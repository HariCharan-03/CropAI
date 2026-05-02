#!/bin/bash
# CropAI Backend — Start Script
# Usage (from inside backend/):   bash start.sh

cd "$(dirname "$0")"   # ensure we're in the backend/ folder

# Kill any old process on port 8000
OLD=$(lsof -ti :8000 2>/dev/null)
if [ -n "$OLD" ]; then
  echo "⚠️  Killing old process on port 8000 (PID $OLD)..."
  kill -9 $OLD 2>/dev/null
  sleep 1
fi

source venv/bin/activate
echo "✅ Virtual env activated"
echo "🌿 Starting CropAI Backend on http://localhost:8000 ..."
python3 app.py
