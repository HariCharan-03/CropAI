#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# setup.sh  –  One-time backend setup
# Run:  bash setup.sh
# ─────────────────────────────────────────────────────────────────
set -e

echo ""
echo "🌿  CropAI Backend  –  Setup"
echo "────────────────────────────"

# 1. Check Python
if ! command -v python3 &>/dev/null; then
  echo "❌  python3 not found. Install Python 3.9+ and try again."
  exit 1
fi
echo "✅  Python: $(python3 --version)"

# 2. Create venv (inside backend/)
if [ ! -d "venv" ]; then
  echo "📦  Creating virtual environment …"
  python3 -m venv venv
fi

# 3. Activate venv
source venv/bin/activate
echo "✅  Virtual env: $(which python)"

# 4. Upgrade pip silently
pip install --upgrade pip -q

# 5. Install dependencies
echo "📦  Installing dependencies …"
pip install -r requirements.txt

echo ""
echo "✅  Setup complete!"
echo ""
echo "   Start the server with:"
echo "   bash run.sh"
echo ""
