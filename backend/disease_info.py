# ──────────────────────────────────────────────────────────────────────────────
# disease_info.py  –  PlantVillage 38-class label → structured disease data
# ──────────────────────────────────────────────────────────────────────────────

DISEASE_INFO = {
    # ── Apple ────────────────────────────────────────────────────────────────
    "Apple___Apple_scab": {
        "crop": "Apple", "disease": "Apple Scab", "severity": "Medium",
        "treatment": [
            "Apply fungicides (e.g., captan or myclobutanil) at bud break.",
            "Remove and destroy fallen leaves to reduce spore load.",
            "Prune to improve air circulation in the canopy.",
            "Plant scab-resistant varieties where possible.",
        ],
    },
    "Apple___Black_rot": {
        "crop": "Apple", "disease": "Black Rot", "severity": "High",
        "treatment": [
            "Prune out all infected branches 8–15 cm below visible symptoms.",
            "Remove mummified fruits and cankers from the orchard floor.",
            "Apply copper-based fungicide at green-tip and tight-cluster stages.",
            "Avoid wounding trees; protect cuts with wound-seal paint.",
        ],
    },
    "Apple___Cedar_apple_rust": {
        "crop": "Apple", "disease": "Cedar Apple Rust", "severity": "Medium",
        "treatment": [
            "Apply myclobutanil or propiconazole at pink stage and after.",
            "Remove nearby Eastern red cedar trees if feasible.",
            "Plant rust-resistant apple varieties for long-term control.",
            "Spray every 7–10 days during wet periods in spring.",
        ],
    },
    "Apple___healthy": {
        "crop": "Apple", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your apple crop looks healthy!"],
    },

    # ── Blueberry ─────────────────────────────────────────────────────────────
    "Blueberry___healthy": {
        "crop": "Blueberry", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your blueberry crop looks healthy!"],
    },

    # ── Cherry ────────────────────────────────────────────────────────────────
    "Cherry_(including_sour)___Powdery_mildew": {
        "crop": "Cherry", "disease": "Powdery Mildew", "severity": "Medium",
        "treatment": [
            "Apply sulfur or potassium bicarbonate fungicide at first sign.",
            "Remove and destroy heavily infected shoots and leaves.",
            "Avoid overhead irrigation; improve air circulation by pruning.",
            "Use resistant varieties in future plantings.",
        ],
    },
    "Cherry_(including_sour)___healthy": {
        "crop": "Cherry", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your cherry crop looks healthy!"],
    },

    # ── Corn / Maize ──────────────────────────────────────────────────────────
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
        "crop": "Corn (Maize)", "disease": "Gray Leaf Spot", "severity": "High",
        "treatment": [
            "Plant resistant hybrids — this is the most effective control.",
            "Rotate with non-host crops (soybean, small grains) for ≥1 year.",
            "Apply strobilurin or triazole fungicide at tasseling if high risk.",
            "Till crop residue to reduce overwintering spore load.",
        ],
    },
    "Corn_(maize)___Common_rust_": {
        "crop": "Corn (Maize)", "disease": "Common Rust", "severity": "Medium",
        "treatment": [
            "Plant rust-resistant corn hybrids.",
            "Apply fungicide (propiconazole or azoxystrobin) if infection is severe.",
            "Scout fields regularly; treat before rust spreads to ears.",
            "Avoid planting near volunteer corn or infected fields.",
        ],
    },
    "Corn_(maize)___Northern_Leaf_Blight": {
        "crop": "Corn (Maize)", "disease": "Northern Leaf Blight", "severity": "High",
        "treatment": [
            "Use resistant hybrids with Ht genes for long-term control.",
            "Apply fungicide (azoxystrobin, pyraclostrobin) at tasseling.",
            "Rotate crops to break disease cycle.",
            "Incorporate or till residue to bury infected plant material.",
        ],
    },
    "Corn_(maize)___healthy": {
        "crop": "Corn (Maize)", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your corn crop looks healthy!"],
    },

    # ── Grape ─────────────────────────────────────────────────────────────────
    "Grape___Black_rot": {
        "crop": "Grape", "disease": "Black Rot", "severity": "High",
        "treatment": [
            "Apply myclobutanil or mancozeb starting at early shoot growth.",
            "Remove and destroy all mummified berries and infected canes.",
            "Train vines to maximize air circulation.",
            "Spray on a 7–10 day schedule through fruit set.",
        ],
    },
    "Grape___Esca_(Black_Measles)": {
        "crop": "Grape", "disease": "Esca (Black Measles)", "severity": "High",
        "treatment": [
            "There is no curative treatment; remove and destroy infected vines.",
            "Protect pruning wounds immediately with fungicide paste (thiophanate-methyl).",
            "Prune during dry weather; avoid large wood removals.",
            "Consider re-grafting with clean material on resistant rootstock.",
        ],
    },
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
        "crop": "Grape", "disease": "Leaf Blight (Isariopsis)", "severity": "Medium",
        "treatment": [
            "Apply copper-based or mancozeb fungicide early in season.",
            "Remove fallen infected leaves from orchard floor.",
            "Improve air circulation through canopy management.",
            "Maintain balanced nutrition — avoid excess nitrogen.",
        ],
    },
    "Grape___healthy": {
        "crop": "Grape", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your grape crop looks healthy!"],
    },

    # ── Orange ────────────────────────────────────────────────────────────────
    "Orange___Haunglongbing_(Citrus_greening)": {
        "crop": "Orange", "disease": "Citrus Greening (HLB)", "severity": "High",
        "treatment": [
            "No cure exists — remove and destroy infected trees immediately.",
            "Control Asian citrus psyllid vector with systemic insecticides.",
            "Use certified disease-free planting material only.",
            "Establish quarantine zones and monitor neighboring orchards.",
        ],
    },

    # ── Peach ────────────────────────────────────────────────────────────────
    "Peach___Bacterial_spot": {
        "crop": "Peach", "disease": "Bacterial Spot", "severity": "Medium",
        "treatment": [
            "Apply copper hydroxide or oxytetracycline sprays in early spring.",
            "Choose resistant variety if replanting.",
            "Prune out infected twigs during dry weather.",
            "Avoid overhead irrigation and working in wet orchards.",
        ],
    },
    "Peach___healthy": {
        "crop": "Peach", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your peach crop looks healthy!"],
    },

    # ── Pepper (Bell) ────────────────────────────────────────────────────────
    "Pepper,_bell___Bacterial_spot": {
        "crop": "Bell Pepper", "disease": "Bacterial Spot", "severity": "Medium",
        "treatment": [
            "Spray copper bactericide at transplanting and weekly during wet weather.",
            "Use certified disease-free seed and transplants.",
            "Avoid overhead irrigation; use drip irrigation.",
            "Rotate peppers with non-solanaceous crops for ≥2 years.",
        ],
    },
    "Pepper,_bell___healthy": {
        "crop": "Bell Pepper", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your pepper crop looks healthy!"],
    },

    # ── Potato ────────────────────────────────────────────────────────────────
    "Potato___Early_blight": {
        "crop": "Potato", "disease": "Early Blight", "severity": "Medium",
        "treatment": [
            "Apply chlorothalonil or mancozeb on a 7–10 day schedule.",
            "Remove and destroy heavily infected foliage.",
            "Ensure adequate potassium and nitrogen for plant vigour.",
            "Rotate with non-solanaceous crops for at least 2 years.",
        ],
    },
    "Potato___Late_blight": {
        "crop": "Potato", "disease": "Late Blight", "severity": "High",
        "treatment": [
            "Apply systemic fungicide (metalaxyl + mancozeb) immediately.",
            "Destroy infected plants — do not compost.",
            "Harvest tubers as soon as possible; cure in warm dry conditions.",
            "Avoid overhead irrigation; plant certified disease-free seed potatoes.",
        ],
    },
    "Potato___healthy": {
        "crop": "Potato", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your potato crop looks healthy!"],
    },

    # ── Raspberry ─────────────────────────────────────────────────────────────
    "Raspberry___healthy": {
        "crop": "Raspberry", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your raspberry crop looks healthy!"],
    },

    # ── Soybean ───────────────────────────────────────────────────────────────
    "Soybean___healthy": {
        "crop": "Soybean", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your soybean crop looks healthy!"],
    },

    # ── Squash ────────────────────────────────────────────────────────────────
    "Squash___Powdery_mildew": {
        "crop": "Squash", "disease": "Powdery Mildew", "severity": "Medium",
        "treatment": [
            "Apply potassium bicarbonate, neem oil, or sulfur fungicide.",
            "Remove heavily infected leaves promptly.",
            "Ensure plants are not overcrowded; improve air circulation.",
            "Avoid overhead watering; water at the base of plants.",
        ],
    },

    # ── Strawberry ────────────────────────────────────────────────────────────
    "Strawberry___Leaf_scorch": {
        "crop": "Strawberry", "disease": "Leaf Scorch", "severity": "Medium",
        "treatment": [
            "Remove and destroy infected leaves and plant debris.",
            "Apply captan or thiram fungicide during wet periods.",
            "Use certified disease-free planting material.",
            "Ensure good drainage and avoid overcrowding.",
        ],
    },
    "Strawberry___healthy": {
        "crop": "Strawberry", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your strawberry crop looks healthy!"],
    },

    # ── Tomato ────────────────────────────────────────────────────────────────
    "Tomato___Bacterial_spot": {
        "crop": "Tomato", "disease": "Bacterial Spot", "severity": "Medium",
        "treatment": [
            "Apply copper bactericide weekly during wet weather.",
            "Use certified disease-free seed and transplants.",
            "Avoid working in field when foliage is wet.",
            "Rotate with non-solanaceous crops for ≥2 years.",
        ],
    },
    "Tomato___Early_blight": {
        "crop": "Tomato", "disease": "Early Blight", "severity": "Medium",
        "treatment": [
            "Apply chlorothalonil or mancozeb fungicide every 7–10 days.",
            "Remove lower infected leaves and destroy them.",
            "Stake plants and use mulch to reduce soil splash.",
            "Ensure balanced fertilization — avoid nitrogen deficiency.",
        ],
    },
    "Tomato___Late_blight": {
        "crop": "Tomato", "disease": "Late Blight", "severity": "High",
        "treatment": [
            "Apply metalaxyl-M or cymoxanil-based fungicide immediately.",
            "Remove and bag all infected plant material — do not compost.",
            "Avoid overhead irrigation; switch to drip irrigation.",
            "Monitor neighboring fields and apply preventive sprays in wet weather.",
        ],
    },
    "Tomato___Leaf_Mold": {
        "crop": "Tomato", "disease": "Leaf Mold", "severity": "Medium",
        "treatment": [
            "Improve greenhouse ventilation to lower humidity below 85%.",
            "Apply chlorothalonil or copper-based fungicide.",
            "Remove infected leaves promptly; do not re-use stakes/clips.",
            "Use mold-resistant varieties in future plantings.",
        ],
    },
    "Tomato___Septoria_leaf_spot": {
        "crop": "Tomato", "disease": "Septoria Leaf Spot", "severity": "Medium",
        "treatment": [
            "Apply mancozeb, chlorothalonil, or copper fungicide at 7-day intervals.",
            "Remove infected leaves immediately; disinfect tools.",
            "Mulch soil surface to prevent spore splash.",
            "Rotate tomato plantings and avoid solanaceous crop residue.",
        ],
    },
    "Tomato___Spider_mites Two-spotted_spider_mite": {
        "crop": "Tomato", "disease": "Two-Spotted Spider Mite", "severity": "High",
        "treatment": [
            "Apply miticide (abamectin, bifenazate) or insecticidal soap.",
            "Release predatory mites (Phytoseiulus persimilis) for bio-control.",
            "Increase humidity to discourage mite populations.",
            "Avoid broad-spectrum insecticides that kill natural enemies.",
        ],
    },
    "Tomato___Target_Spot": {
        "crop": "Tomato", "disease": "Target Spot", "severity": "Medium",
        "treatment": [
            "Apply azoxystrobin, chlorothalonil, or mancozeb fungicide.",
            "Remove plant debris and infected leaves promptly.",
            "Improve air circulation; avoid overhead watering.",
            "Rotate crops and use clean transplants.",
        ],
    },
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
        "crop": "Tomato", "disease": "Yellow Leaf Curl Virus (TYLCV)", "severity": "High",
        "treatment": [
            "Control whitefly vector with imidacloprid or thiamethoxam.",
            "Install yellow sticky traps; use reflective mulches to deter whiteflies.",
            "Plant TYLCV-resistant varieties (e.g., Ty-1, Ty-3 gene lines).",
            "Remove and destroy infected plants immediately to prevent spread.",
        ],
    },
    "Tomato___Tomato_mosaic_virus": {
        "crop": "Tomato", "disease": "Tomato Mosaic Virus (ToMV)", "severity": "High",
        "treatment": [
            "No chemical cure — remove and destroy infected plants.",
            "Wash hands and disinfect tools with 10% bleach solution.",
            "Control aphid vectors with insecticides or reflective mulch.",
            "Use virus-free certified seed and resistant varieties.",
        ],
    },
    "Tomato___healthy": {
        "crop": "Tomato", "disease": "Healthy", "severity": "None",
        "treatment": ["No treatment needed. Your tomato crop looks healthy!"],
    },
}


def get_disease_info(label: str) -> dict:
    """
    Given a raw HuggingFace model label (e.g. 'Tomato with Early Blight' or 'Tomato___Early_blight'),
    parse it and return structured disease information with treatments.
    """
    is_healthy = "healthy" in label.lower()
    
    # 1. Parse the crop and disease from the label string
    if " with " in label:
        parts = label.split(" with ")
        crop = parts[0].strip().title()
        disease = parts[1].strip().title()
    elif "___" in label:
        parts = label.replace(" ", "_").split("___")
        crop = parts[0].replace("_", " ").strip().title()
        disease = parts[1].replace("_", " ").strip().title() if len(parts) > 1 else "Unknown"
    elif is_healthy:
        crop = label.lower().replace("healthy", "").strip().title()
        if not crop:
            crop = "Unknown"
        disease = "Healthy"
    else:
        crop = label.title()
        disease = "Unknown"

    if is_healthy:
        disease = "Healthy"

    # 2. Try to find a match in the DISEASE_INFO dictionary values
    for info in DISEASE_INFO.values():
        c1, c2 = info["crop"].lower(), crop.lower()
        d1, d2 = info["disease"].lower(), disease.lower()
        
        # Check if crop names and disease names intersect
        if (c1 in c2 or c2 in c1) and (d1 in d2 or d2 in d1):
            return {
                "crop": info["crop"],
                "disease": info["disease"],
                "severity": info["severity"],
                "treatment": info["treatment"]
            }
            
    # 3. Fallback generic response if no matching detailed treatment is found
    return {
        "crop": crop,
        "disease": disease,
        "severity": "None" if is_healthy else "Medium",
        "treatment": (
            ["Your crop appears healthy — keep up good cultural practices!"]
            if is_healthy else
            [
                "Isolate the plant if possible to prevent spreading to neighboring crops.",
                "Remove and destroy severely affected leaves or stems.",
                "Ensure proper watering, balanced nutrition, and good air circulation.",
                "Consult a local agricultural extension officer for specific remedies."
            ]
        ),
    }
