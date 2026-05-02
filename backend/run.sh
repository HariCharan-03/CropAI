#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# run.sh  –  Start the CropAI backend server
# Run:  bash run.sh
# ─────────────────────────────────────────────────────────────────
set -e

# Activate virtual environment
if [ ! -d "venv" ]; then
  echo "❌  venv not found. Run 'bash setup.sh' first."
  exit 1
fi

source venv/bin/activate
echo "🌿  Starting CropAI backend on http://localhost:5000 …"
echo "   Press Ctrl+C to stop."
echo ""
python app.py
