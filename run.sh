#!/bin/bash
# CropAI — Start both servers
# Usage: bash run.sh

echo "🌿 Starting CropAI..."

# Backend
cd "$(dirname "$0")/backend"
source venv/bin/activate
nohup python3 app.py > /tmp/cropai_backend.log 2>&1 &
echo "✅ Backend starting at http://localhost:8000  (log: /tmp/cropai_backend.log)"

# Frontend
cd "$(dirname "$0")/frontend"
nohup npm run dev > /tmp/cropai_frontend.log 2>&1 &
echo "✅ Frontend starting at http://localhost:5173  (log: /tmp/cropai_frontend.log)"

echo ""
echo "⏳ Waiting for model to load (~20s)..."
sleep 20
curl -s http://localhost:8000/health && echo ""
echo ""
echo "🚀 CropAI is ready! Open http://localhost:5173"
