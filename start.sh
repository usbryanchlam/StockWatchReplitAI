#!/bin/bash

export PYTHONPATH="${PYTHONPATH}:$(pwd)"
export DATABASE_URL="sqlite:////home/runner/workspace/stocktracker.db"
python backend/app.py &
BACKEND_PID=$!

npm run dev &
FRONTEND_PID=$!

wait $BACKEND_PID $FRONTEND_PID
