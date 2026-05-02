"""
app.py  –  CropAI Flask Backend
================================
Endpoints:
  GET  /health    → liveness check
  POST /predict   → crop disease prediction

Usage:
  python app.py            # starts on http://localhost:8000
  PORT=9000 python app.py  # override port
"""

import os
import sys
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# ── Model singleton ───────────────────────────────────────────────────────────
_predictor = None

def get_predictor():
    global _predictor
    if _predictor is None:
        from model import predict_from_bytes
        _predictor = predict_from_bytes
        print("[app] Predictor loaded ✓")
    return _predictor


# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    """Liveness check – also confirms model is loaded."""
    # Warm-up model on first health call
    try:
        get_predictor()
        model_ok = True
    except Exception as e:
        model_ok = False
    return jsonify({
        "status":  "ok" if model_ok else "degraded",
        "model":   "loaded" if model_ok else "not loaded",
        "service": "CropAI Backend",
        "version": "1.0.0",
    })


@app.post("/predict")
def predict():
    """
    Accepts multipart/form-data with field 'image'.
    Returns:
    {
        "crop":       "Tomato",
        "disease":    "Early Blight",
        "confidence": 0.97,
        "severity":   "Medium",
        "treatment":  ["Apply fungicide ...", ...]
        "top3":       [{"label": "...", "confidence": 0.97}, ...]
    }
    """
    # ── Input validation ──────────────────────────────────────────────────────
    if "image" not in request.files:
        return jsonify({"error": "Missing 'image' field in form data."}), 400

    file = request.files["image"]

    if not file or file.filename == "":
        return jsonify({"error": "No file selected."}), 400

    allowed_mime = {
        "image/jpeg", "image/jpg", "image/png",
        "image/webp", "image/gif", "image/bmp",
    }
    if file.content_type and file.content_type.lower() not in allowed_mime:
        return jsonify({"error": f"Unsupported type: {file.content_type}"}), 415

    # ── Read bytes ────────────────────────────────────────────────────────────
    image_bytes = file.read()
    if len(image_bytes) == 0:
        return jsonify({"error": "Uploaded file is empty."}), 400

    # Check size ≤ 15 MB
    if len(image_bytes) > 15 * 1024 * 1024:
        return jsonify({"error": "File too large. Max 15 MB."}), 413

    # ── Run inference ─────────────────────────────────────────────────────────
    try:
        predict_fn = get_predictor()
        result     = predict_fn(image_bytes)

        # Validation errors from model layer
        if "error" in result:
            code = result.get("code", "")
            status = 422 if code in ("INVALID_IMAGE", "NOT_PLANT") else 400
            return jsonify(result), status

        return jsonify(result), 200
    except Exception as exc:
        print(f"[app] Prediction error: {exc}", file=sys.stderr)
        return jsonify({"error": "Prediction failed. Check server logs."}), 500


# ── Entry point ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    # NOTE: macOS reserves port 5000 for AirPlay. We use 8000 instead.
    port = int(os.environ.get("PORT", 8000))

    print(f"\n🌿  CropAI Backend  →  http://localhost:{port}")
    print(   "   POST /predict  |  GET /health\n")

    # Pre-load model so first request isn't slow
    try:
        get_predictor()
    except Exception as e:
        print(f"[app] WARNING: Model failed to load: {e}", file=sys.stderr)

    app.run(host="0.0.0.0", port=port, debug=False)
