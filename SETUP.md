# 🚀 Livesitter Setup Guide

## Quick Setup for Different Platforms

### Windows Users

1. **Install Prerequisites**
   ```powershell
   # Install Python 3.8+ from python.org
   # Install Node.js 16+ from nodejs.org
   # Install MongoDB Community Edition
   # Install FFmpeg (using Chocolatey recommended):
   choco install ffmpeg
   ```

2. **Setup and Run**
   ```powershell
   # Double-click start-dev.bat or run:
   .\start-dev.bat
   ```

### macOS/Linux Users

1. **Install Prerequisites**
   ```bash
   # macOS (using Homebrew)
   brew install python node mongodb ffmpeg
   
   # Ubuntu/Debian
   sudo apt update
   sudo apt install python3 python3-pip nodejs npm mongodb ffmpeg
   ```

2. **Setup and Run**
   ```bash
   # Make script executable and run
   chmod +x start-dev.sh
   ./start-dev.sh
   ```

### Manual Setup (All Platforms)

If the automated scripts don't work, follow these steps:

1. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   
   # Windows:
   venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   
   pip install -r requirements.txt
   python app.py
   ```

2. **Frontend Setup (New Terminal)**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **MongoDB**
   - Ensure MongoDB is running on localhost:27017
   - No additional configuration needed

## Verification

After setup, you should see:
- Backend running on http://localhost:5000
- Frontend running on http://localhost:3000
- MongoDB running on localhost:27017

Visit http://localhost:3000 to start using the application!

## Troubleshooting

### Common Issues

1. **FFmpeg not found**: Add FFmpeg to your system PATH
2. **Python virtual environment issues**: Use `python3` instead of `python` on some systems
3. **Port conflicts**: Stop other services running on ports 3000 or 5000
4. **MongoDB connection**: Check if MongoDB service is running

### Support

Check the main README.md for detailed troubleshooting and configuration options.
