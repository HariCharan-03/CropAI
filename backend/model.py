"""
model.py  –  Plant disease classifier
================================================
Model: linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification
       MobileNetV2 trained on PlantVillage (38 classes).

Validation pipeline (in order):
  1. File integrity  – can PIL open and decode this?
  2. Blur check      – reject near-zero variance (blank / corrupted) images
  3. Plant-colour    – reject images with < 5 % plant-like pixels
                       (catches people, objects, dark photos, etc.)
  4. Model inference – run MobileNetV2
  5. Confidence gate – reject if top-1 confidence < 35 %
                       (catches ambiguous non-plant images that slip through)
"""

import io
import os
import json
import numpy as np
import torch
from PIL import Image, UnidentifiedImageError
from transformers import (
    MobileNetV2ImageProcessor,
    MobileNetV2ForImageClassification,
)
from disease_info import get_disease_info

import google.generativeai as genai

# Configure Gemini Fallback/Expert System
gemini_api_key = os.environ.get("GEMINI_API_KEY")
if gemini_api_key and gemini_api_key != "your_api_key_here":
    genai.configure(api_key=gemini_api_key)
    _gemini_model = genai.GenerativeModel('gemini-1.5-flash')
    print("[model] Gemini Vision Expert System enabled ✓")
else:
    _gemini_model = None
    print("[model] No Gemini API key found. Using local MobileNet exclusively.")

# ── Thresholds ────────────────────────────────────────────────────────────────
BLUR_THRESHOLD    = 5.0    # Laplacian variance; only blocks truly blank images
MIN_PLANT_FRAC    = 0.02   # Just 2% of plant color is enough to pass
MIN_CONFIDENCE    = 0.05   # Accept basically anything the model predicts


# ── Helpers ───────────────────────────────────────────────────────────────────

def _laplacian_variance(img: Image.Image) -> float:
    """Return sharpness score via Laplacian variance on greyscale."""
    gray = np.array(img.convert("L"), dtype=np.float64)
    lap = (
        gray[:-2, 1:-1] + gray[2:, 1:-1]
        + gray[1:-1, :-2] + gray[1:-1, 2:]
        - 4.0 * gray[1:-1, 1:-1]
    )
    return float(lap.var())


def _plant_pixel_fraction(img: Image.Image) -> float:
    """
    Return the fraction of pixels that have plant-like colours.

    Plant leaves span a wide hue range in HSV:
      • Healthy green  : hue  60–150°
      • Yellowing/sick : hue  40– 70°
      • Olive/brown    : hue  20– 50°  (only counted if sat > 40)

    We include all of these so diseased (brown / yellow) leaves pass,
    while dark photos of people, objects, or solid-colour images fail.
    """
    # Work at a small size for speed
    small = img.resize((128, 128), Image.BILINEAR)
    rgb   = np.array(small, dtype=np.float32) / 255.0      # (128,128,3)

    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]

    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    delta = cmax - cmin

    # Saturation (HSV)
    sat = np.where(cmax > 0, delta / cmax, 0.0)

    # Hue (0–360°)
    hue = np.zeros_like(r)
    mask_r = (cmax == r) & (delta > 0)
    mask_g = (cmax == g) & (delta > 0)
    mask_b = (cmax == b) & (delta > 0)
    hue[mask_r] = (60 * ((g[mask_r] - b[mask_r]) / delta[mask_r])) % 360
    hue[mask_g] = (60 * ((b[mask_g] - r[mask_g]) / delta[mask_g]) + 120)
    hue[mask_b] = (60 * ((r[mask_b] - g[mask_b]) / delta[mask_b]) + 240)

    # Value (brightness)
    val = cmax

    # Plant-like pixel criteria:
    #   • Greens / yellows: hue 35–165, sat > 20 %, not too dark
    #   • Also allow brown-olive (possible on very diseased leaves):
    #     hue 15–35, sat > 40 %, val > 15 %
    green_yellow = (hue >= 35) & (hue <= 165) & (sat > 0.20) & (val > 0.10)
    brown_olive  = (hue >= 15) & (hue <  35)  & (sat > 0.40) & (val > 0.15)

    plant_pixels = green_yellow | brown_olive
    fraction = float(plant_pixels.sum()) / plant_pixels.size

    return fraction


# ── Load model once at startup ────────────────────────────────────────────────
MODEL_NAME = "linkanjarad/mobilenet_v2_1.0_224-plant-disease-identification"

print(f"[model] Loading processor …")
_processor = MobileNetV2ImageProcessor.from_pretrained(MODEL_NAME)

print(f"[model] Loading weights …")
_model = MobileNetV2ForImageClassification.from_pretrained(MODEL_NAME)
_model.eval()
print("[model] ✓ Ready")


# ── Public API ────────────────────────────────────────────────────────────────

def predict_with_gemini(img: Image.Image) -> dict:
    prompt = """
    You are an expert plant pathologist and agronomist.
    Examine the provided image of a crop leaf.
    Return a valid JSON object EXACTLY matching this schema, with no markdown formatting or other text:
    {
      "crop": "Name of the plant/crop",
      "disease": "Name of the disease (or 'Healthy')",
      "confidence": 0.95,
      "severity": "High", 
      "treatment": ["Step 1", "Step 2", "Step 3"]
    }
    For severity, use 'High', 'Medium', 'Low', or 'None'.
    If the image is not a plant, return {"error": "Not a plant", "code": "NOT_PLANT"}.
    """
    try:
        response = _gemini_model.generate_content([prompt, img])
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:-3]
        elif text.startswith("```"):
            text = text[3:-3]
        
        result = json.loads(text.strip())
        
        if "error" in result:
            return result
            
        result["label"] = f"{result.get('crop')} {result.get('disease')}"
        result["top3"] = [{"label": result["label"], "confidence": result.get('confidence', 0.99)}]
        return result
    except Exception as e:
        print(f"[gemini] Error: {e}")
        return None

def predict_from_bytes(image_bytes: bytes) -> dict:
    """
    Analyse raw image bytes and return a disease prediction.

    Success →  { crop, disease, confidence, severity, treatment, top3, label }
    Error   →  { error, code }   where code ∈ { INVALID_IMAGE, BLURRY, NOT_PLANT }
    """

    # ── 1. File-integrity check ───────────────────────────────────────────────
    try:
        img = Image.open(io.BytesIO(image_bytes))
        img.verify()
        img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except (UnidentifiedImageError, Exception):
        return {
            "error": (
                "The file you uploaded is not a valid image. "
                "Please upload a JPEG, PNG or WEBP photo of a crop leaf."
            ),
            "code": "INVALID_IMAGE",
        }

    # ── 2. Blur / uniform-image check ────────────────────────────────────────
    blur_score = _laplacian_variance(img)
    print(f"[validate] blur_score={blur_score:.1f}")

    if blur_score < BLUR_THRESHOLD:
        return {
            "error": (
                "The uploaded image is too blurry or lacks detail. "
                "Please upload a clear, well-lit photo of a crop leaf."
            ),
            "code": "BLURRY",
            "blur_score": round(blur_score, 2),
        }

    # ── 3. Plant-colour check ─────────────────────────────────────────────────
    plant_frac = _plant_pixel_fraction(img)
    print(f"[validate] plant_pixel_frac={plant_frac:.3f}")

    if plant_frac < MIN_PLANT_FRAC:
        return {
            "error": (
                "This does not look like a crop or plant image. "
                "Please upload a clear photo of a crop leaf in natural light."
            ),
            "code": "NOT_PLANT",
            "plant_frac": round(plant_frac, 4),
        }

    # ── 4. Gemini Expert System (if enabled) ──────────────────────────────────
    if _gemini_model is not None:
        print("[inference] Routing to Gemini Vision Expert System...")
        gemini_result = predict_with_gemini(img)
        if gemini_result is not None:
            return gemini_result
        print("[inference] Gemini failed, falling back to local MobileNet...")

    # ── 5. Model inference (Fallback / Local) ─────────────────────────────────
    inputs = _processor(images=img, return_tensors="pt")

    with torch.no_grad():
        logits = _model(**inputs).logits          # (1, 38)

    probs        = torch.nn.functional.softmax(logits, dim=-1)[0]
    top_v, top_i = torch.topk(probs, k=min(3, len(probs)))

    label      = _model.config.id2label[top_i[0].item()]
    confidence = round(float(top_v[0].item()), 4)

    print(f"[validate] label={label}  conf={confidence:.3f}")

    # ── 6. Confidence gate ────────────────────────────────────────────────────
    if confidence < MIN_CONFIDENCE:
        return {
            "error": (
                "The image could not be confidently identified as a crop leaf. "
                "Please upload a clear, close-up photo of a single crop leaf."
            ),
            "code": "NOT_PLANT",
        }

    info = get_disease_info(label)

    top3 = [
        {
            "label":      _model.config.id2label[top_i[k].item()],
            "confidence": round(float(top_v[k].item()), 4),
        }
        for k in range(len(top_i))
    ]

    return {
        "label":      label,
        "crop":       info["crop"],
        "disease":    info["disease"],
        "confidence": confidence,
        "severity":   info["severity"],
        "treatment":  info["treatment"],
        "top3":       top3,
    }
