from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_pymongo import PyMongo
from bson import ObjectId
import subprocess
import threading
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# MongoDB configuration
app.config["MONGO_URI"] = "mongodb://localhost:27017/livesitter"
mongo = PyMongo(app)

# Import routes
from routes.overlay_routes import overlay_bp
from routes.stream_routes import stream_bp

app.register_blueprint(overlay_bp, url_prefix='/api/overlays')
app.register_blueprint(stream_bp, url_prefix='/api/stream')

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "timestamp": datetime.utcnow().isoformat()})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
