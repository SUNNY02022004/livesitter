# 🎥 Livesitter - RTSP Livestream with Custom Overlays

A full-stack web application that enables real-time RTSP streaming in web browsers with dynamic custom overlays. Users can add, position, and manage text and image overlays on live video streams with an intuitive drag-and-drop interface.

## 🌟 Key Features

- **🎬 RTSP Streaming**: Real-time streaming from RTSP sources with automatic HLS conversion for browser compatibility
- **📝 Text Overlays**: Add custom text with adjustable position, size, opacity, and styling
- **🖼️ Image Overlays**: Insert logos and graphics with full positioning control
- **🎛️ Drag & Drop**: Intuitive overlay positioning directly on the video player
- **⚡ Real-time Updates**: Live overlay management without interrupting the video stream
- **💾 Persistent Storage**: All overlay settings automatically saved in MongoDB
- **📱 Responsive Design**: Optimized for desktop and mobile devices
- **🔄 CRUD Operations**: Complete overlay management (Create, Read, Update, Delete)
- **🎨 Modern UI**: Beautiful, intuitive interface with gradient designs and smooth animations

## 🛠️ Tech Stack

### Backend
- **Python 3.8+**
- **Flask** - Web framework
- **Flask-PyMongo** - MongoDB integration
- **Flask-CORS** - Cross-origin resource sharing
- **FFmpeg** - RTSP to HLS conversion

### Frontend
- **React 18** - Frontend framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **HLS.js** - HLS video streaming
- **CSS3** - Modern styling with gradients and animations

### Database
- **MongoDB** - Document database for overlay storage

## 📋 External Requirements & Prerequisites

Before starting, ensure you have the following installed on your system:

### 🐍 Python 3.8+
- **Windows**: Download from [python.org](https://www.python.org/downloads/)
- **macOS**: `brew install python` or download from python.org
- **Linux**: `sudo apt install python3 python3-pip` (Ubuntu/Debian)

### 🟢 Node.js 16+ & npm
- **Windows/macOS**: Download from [nodejs.org](https://nodejs.org/)
- **macOS**: `brew install node`
- **Linux**: `sudo apt install nodejs npm`

### 🍃 MongoDB
- **Windows**: Download MongoDB Community from [mongodb.com](https://www.mongodb.com/try/download/community)
- **macOS**: `brew install mongodb-community`
- **Linux**: Follow [MongoDB installation guide](https://docs.mongodb.com/manual/administration/install-on-linux/)
- **Alternative**: Use MongoDB Atlas (cloud) and update connection string

### 🎬 FFmpeg (Critical for RTSP streaming)
- **Windows**: 
  - Using Chocolatey: `choco install ffmpeg`
  - Manual: Download from [ffmpeg.org](https://ffmpeg.org/download.html) and add to PATH
- **macOS**: `brew install ffmpeg`
- **Linux**: `sudo apt install ffmpeg`

### 🔧 Additional Tools (Optional)
- **Git**: For cloning the repository
- **MongoDB Compass**: GUI for MongoDB database management
- **Postman**: For API testing

## 🚀 Installation & Setup

### Method 1: Quick Start (Recommended)

**For Windows Users:**
```powershell
# Clone the repository
git clone https://github.com/yourusername/livesitter.git
cd livesitter

# Run automated setup
.\start-dev.bat
```

**For macOS/Linux Users:**
```bash
# Clone the repository
git clone https://github.com/yourusername/livesitter.git
cd livesitter

# Make script executable and run
chmod +x start-dev.sh
./start-dev.sh
```

### Method 2: Manual Installation

#### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/livesitter.git
cd livesitter
```

#### Step 2: Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

#### Step 3: Frontend Setup
```bash
cd ../frontend

# Install Node.js dependencies
npm install
```

#### Step 4: Database Setup
- **Local MongoDB**: Ensure MongoDB is running on `mongodb://localhost:27017`
- **Cloud MongoDB**: Update connection string in `backend/config.py`

#### Step 5: Verify FFmpeg Installation
```bash
# Test FFmpeg installation
ffmpeg -version
```
If FFmpeg is not found, install it using the instructions above.

### 🏃 Running the Application

#### Terminal 1 - Backend Server
```bash
cd backend

# Activate virtual environment (if not already active)
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Start Flask server
python app.py
```
✅ Backend will run on `http://localhost:5000`

#### Terminal 2 - Frontend Server
```bash
cd frontend

# Start React development server
npm start
```
✅ Frontend will run on `http://localhost:3000`

#### 🌐 Access the Application
1. Open browser and navigate to `http://localhost:3000`
2. Click **"Play"** to start the RTSP livestream
3. Use **"Overlay Dashboard"** to create and manage overlays
4. Drag overlays on the video to reposition them

## 📁 Project Structure

```
livesitter/
├── backend/
│   ├── app.py                 # Flask application entry point
│   ├── config.py             # Configuration settings
│   ├── requirements.txt      # Python dependencies
│   ├── models/
│   │   └── overlay.py        # Overlay data model
│   └── routes/
│       ├── overlay_routes.py # Overlay CRUD API endpoints
│       └── stream_routes.py  # Stream management endpoints
├── frontend/
│   ├── package.json          # Node.js dependencies
│   ├── public/
│   │   └── index.html        # HTML template
│   └── src/
│       ├── App.js            # Main React component
│       ├── App.css           # Global styles
│       ├── index.js          # React entry point
│       ├── index.css         # Base styles
│       ├── api/
│       │   └── overlayApi.js # API client functions
│       ├── components/
│       │   ├── VideoPlayer.jsx    # Video player with overlay support
│       │   ├── VideoPlayer.css
│       │   ├── OverlayEditor.jsx  # Overlay creation/editing form
│       │   └── OverlayEditor.css
│       └── pages/
│           ├── LandingPage.jsx    # Home page with video player
│           ├── LandingPage.css
│           ├── OverlayDashboard.jsx  # Overlay management interface
│           └── OverlayDashboard.css
└── README.md
```

## 🎮 Usage Guide

### 1. Landing Page
- View the livestream with all active overlays
- Click "Play" to start the RTSP stream
- Navigate to the Dashboard for overlay management

### 2. Overlay Dashboard
- **Create Overlays**: Use the editor to add text or image overlays
- **Edit Overlays**: Click on overlays in the list or on the video to edit
- **Position Overlays**: Drag overlays directly on the video player
- **Delete Overlays**: Select an overlay and click delete

### 3. Overlay Properties
- **Type**: Text or Image
- **Content**: Text content or image URL
- **Position**: X and Y coordinates (percentage)
- **Size**: Width and height in pixels
- **Opacity**: Transparency level (0-100%)
- **Z-Index**: Layer stacking order

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=mongodb://localhost:27017/livesitter
SECRET_KEY=your-secret-key-here
FFMPEG_PATH=ffmpeg
```

### RTSP URL Configuration

The default RTSP URL is set in `backend/config.py`:
```python
DEFAULT_RTSP_URL = 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov'
```

You can change this to your own RTSP stream or pass a different URL when starting the stream.

## 🌐 API Endpoints

### Overlay Management
- `GET /api/overlays` - Get all overlays
- `POST /api/overlays` - Create new overlay
- `GET /api/overlays/<id>` - Get specific overlay
- `PUT /api/overlays/<id>` - Update overlay
- `DELETE /api/overlays/<id>` - Delete overlay

### Stream Management
- `POST /api/stream/start` - Start RTSP to HLS conversion
- `POST /api/stream/stop` - Stop stream conversion
- `GET /api/stream/status` - Get stream status
- `GET /api/stream/playlist.m3u8` - Get HLS playlist

### Health Check
- `GET /api/health` - Backend health status

## 💻 System Requirements

### Minimum Requirements
- **OS**: Windows 10, macOS 10.14+, or Linux (Ubuntu 18+)
- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 2GB free space
- **Network**: Stable internet connection for RTSP streaming

### Recommended Specifications
- **CPU**: Multi-core processor for smooth video processing
- **RAM**: 8GB+ for optimal performance
- **Network**: High-speed internet for HD streaming

## 🐛 Troubleshooting

### ❌ Common Issues & Solutions

#### 1. FFmpeg Not Found
```bash
# Symptoms: "FFmpeg not found" or stream conversion fails
# Solution:
# Windows:
choco install ffmpeg
# Or add FFmpeg to system PATH manually

# macOS:
brew install ffmpeg

# Linux:
sudo apt install ffmpeg

# Verify installation:
ffmpeg -version
```

#### 2. MongoDB Connection Failed
```bash
# Symptoms: Backend fails to start with MongoDB errors
# Solutions:

# Check if MongoDB is running:
mongod --version

# Start MongoDB service:
# Windows: Start MongoDB service from Services app
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Alternative: Use MongoDB Atlas (cloud)
# Update MONGO_URI in backend/config.py
```

#### 3. Python Virtual Environment Issues
```bash
# Symptoms: Package import errors or "module not found"
# Solution:

# Ensure virtual environment is activated:
# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate

# Reinstall dependencies:
pip install -r requirements.txt
```

#### 4. Node.js/npm Issues
```bash
# Symptoms: npm install fails or React won't start
# Solutions:

# Clear npm cache:
npm cache clean --force

# Delete node_modules and reinstall:
rm -rf node_modules package-lock.json
npm install

# Use specific Node version:
# Install nvm and use Node 16+
```

#### 5. RTSP Stream Not Playing
```bash
# Symptoms: Video player shows error or infinite loading
# Solutions:

# Test RTSP URL manually:
ffmpeg -i "rtsp://your-stream-url" -t 10 test.mp4

# Check network connectivity:
ping wowzaec2demo.streamlock.net

# Try alternative RTSP URLs:
# rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_175k.mov
```

#### 6. Port Already in Use
```bash
# Symptoms: "Port 3000/5000 already in use"
# Solutions:

# Kill processes on ports:
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

#### 7. CORS Errors
```bash
# Symptoms: API calls fail with CORS errors
# Solutions:

# Ensure backend is running on port 5000
# Check proxy setting in frontend/package.json
# Verify Flask-CORS is installed: pip install Flask-CORS
```

#### 8. Overlay Not Saving
```bash
# Symptoms: Overlays disappear after refresh
# Solutions:

# Check MongoDB connection in backend logs
# Verify database permissions
# Check API endpoints with: curl http://localhost:5000/api/health
```

### 🔍 Validation Checklist

Before submitting to GitHub, verify:

```bash
# ✅ Backend validation
cd backend
python app.py  # Should start without errors

# ✅ Frontend validation  
cd frontend
npm start     # Should compile and run

# ✅ FFmpeg validation
ffmpeg -version  # Should show version info

# ✅ MongoDB validation
mongod --version  # Should show version info

# ✅ API health check
curl http://localhost:5000/api/health  # Should return {"status": "healthy"}
```

## 🚀 Deployment

### Development Environment
- Use the provided startup scripts for local development
- MongoDB runs locally or via Docker
- All dependencies installed via package managers

### Production Deployment
1. **Backend**: Deploy Flask app using Gunicorn/uWSGI
2. **Frontend**: Build and serve with Nginx or CDN
3. **Database**: Use MongoDB Atlas or dedicated MongoDB server
4. **Streaming**: Ensure FFmpeg is available on production server

### Environment Variables
Create `.env` file in backend directory:
```env
MONGO_URI=mongodb://localhost:27017/livesitter
SECRET_KEY=your-production-secret-key
FFMPEG_PATH=ffmpeg
FLASK_ENV=production
```

## 🔒 Security Considerations

⚠️ **Important**: This is a development version. For production use:

- [ ] Add user authentication and authorization
- [ ] Validate and sanitize all user inputs
- [ ] Use HTTPS/SSL certificates
- [ ] Secure MongoDB with authentication
- [ ] Implement rate limiting on API endpoints
- [ ] Use environment variables for sensitive data
- [ ] Enable CSRF protection
- [ ] Implement input validation on overlay content

## 📈 Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time overlay updates with WebSockets
- [ ] Overlay templates and presets
- [ ] Multiple video sources support
- [ ] Recording functionality
- [ ] Advanced overlay animations
- [ ] Mobile app for overlay control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- FFmpeg for video processing
- React community for excellent documentation
- Flask for the lightweight backend framework
- MongoDB for flexible data storage

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the GitHub issues
3. Create a new issue with detailed information

---

**Built with ❤️ using React, Flask, and MongoDB**
