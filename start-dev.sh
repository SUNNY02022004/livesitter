#!/bin/bash

echo "🎥 Starting Livesitter Development Environment..."
echo

# Function to check if a process is running
is_running() {
    pgrep -f "$1" > /dev/null
}

# Start MongoDB if not running
echo "[1/3] Checking MongoDB..."
if is_running "mongod"; then
    echo "✅ MongoDB already running"
else
    echo "🔄 Starting MongoDB..."
    if command -v mongod &> /dev/null; then
        mongod &
        sleep 3
        echo "✅ MongoDB started"
    else
        echo "❌ MongoDB not found. Please install MongoDB."
        exit 1
    fi
fi

echo
echo "[2/3] Starting Flask Backend..."
cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "🔄 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment and start Flask
source venv/bin/activate
if [ ! -f "requirements_installed.flag" ]; then
    echo "🔄 Installing Python dependencies..."
    pip install -r requirements.txt
    touch requirements_installed.flag
fi

echo "✅ Starting Flask server..."
python app.py &
FLASK_PID=$!

cd ..

echo
echo "[3/3] Starting React Frontend..."
cd frontend

# Install npm dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "🔄 Installing Node.js dependencies..."
    npm install
fi

echo "✅ Starting React development server..."
npm start &
REACT_PID=$!

cd ..

echo
echo "🚀 Development environment started!"
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend:  http://localhost:5000"
echo
echo "Press Ctrl+C to stop all servers"

# Function to cleanup on exit
cleanup() {
    echo
    echo "🛑 Stopping development servers..."
    kill $FLASK_PID 2>/dev/null
    kill $REACT_PID 2>/dev/null
    exit 0
}

# Trap Ctrl+C
trap cleanup INT

# Wait for user to stop
wait
