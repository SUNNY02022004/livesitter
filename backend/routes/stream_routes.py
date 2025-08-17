from flask import Blueprint, request, jsonify, current_app, send_file
import subprocess
import threading
import os
import time
from config import Config

stream_bp = Blueprint('stream', __name__)

# Global variable to track streaming process
streaming_process = None
streaming_thread = None

def convert_rtsp_to_hls(rtsp_url, output_dir):
    """Convert RTSP stream to HLS format using FFmpeg"""
    global streaming_process
    
    try:
        # Create output directory if it doesn't exist
        os.makedirs(output_dir, exist_ok=True)
        
        # FFmpeg command to convert RTSP to HLS
        playlist_path = os.path.join(output_dir, 'playlist.m3u8')
        segment_pattern = os.path.join(output_dir, 'segment_%03d.ts')
        
        ffmpeg_cmd = [
            'ffmpeg',
            '-i', rtsp_url,
            '-c:v', 'libx264',
            '-c:a', 'aac',
            '-f', 'hls',
            '-hls_time', str(Config.HLS_SEGMENT_TIME),
            '-hls_list_size', str(Config.HLS_LIST_SIZE),
            '-hls_flags', 'delete_segments',
            '-hls_segment_filename', segment_pattern,
            '-y',  # Overwrite output files
            playlist_path
        ]
        
        # Start FFmpeg process
        streaming_process = subprocess.Popen(
            ffmpeg_cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE
        )
        
        # Wait for process to complete or be terminated
        streaming_process.wait()
        
    except Exception as e:
        print(f"Error in RTSP to HLS conversion: {str(e)}")
        if streaming_process:
            streaming_process.terminate()

@stream_bp.route('/start', methods=['POST'])
def start_stream():
    """Start RTSP to HLS conversion"""
    global streaming_process, streaming_thread
    
    try:
        data = request.get_json()
        rtsp_url = data.get('rtsp_url', Config.DEFAULT_RTSP_URL)
        
        # Stop existing stream if running
        if streaming_process and streaming_process.poll() is None:
            streaming_process.terminate()
            streaming_process.wait()
        
        # Create HLS output directory
        output_dir = Config.HLS_OUTPUT_DIR
        
        # Start conversion in a separate thread
        streaming_thread = threading.Thread(
            target=convert_rtsp_to_hls,
            args=(rtsp_url, output_dir)
        )
        streaming_thread.daemon = True
        streaming_thread.start()
        
        # Wait a moment for the stream to start
        time.sleep(2)
        
        return jsonify({
            'success': True,
            'message': 'Stream conversion started',
            'hls_url': '/api/stream/playlist.m3u8',
            'rtsp_url': rtsp_url
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/stop', methods=['POST'])
def stop_stream():
    """Stop RTSP to HLS conversion"""
    global streaming_process
    
    try:
        if streaming_process and streaming_process.poll() is None:
            streaming_process.terminate()
            streaming_process.wait()
            
            return jsonify({
                'success': True,
                'message': 'Stream stopped'
            }), 200
        else:
            return jsonify({
                'success': False,
                'message': 'No active stream found'
            }), 400
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/status', methods=['GET'])
def stream_status():
    """Get stream status"""
    global streaming_process
    
    try:
        is_active = streaming_process and streaming_process.poll() is None
        
        return jsonify({
            'success': True,
            'is_active': is_active,
            'process_id': streaming_process.pid if is_active else None
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/playlist.m3u8', methods=['GET'])
def serve_playlist():
    """Serve HLS playlist file"""
    try:
        playlist_path = os.path.join(Config.HLS_OUTPUT_DIR, 'playlist.m3u8')
        
        if os.path.exists(playlist_path):
            return send_file(playlist_path, mimetype='application/vnd.apple.mpegurl')
        else:
            return jsonify({
                'success': False,
                'error': 'Playlist not found. Make sure stream is active.'
            }), 404
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@stream_bp.route('/segment/<filename>', methods=['GET'])
def serve_segment(filename):
    """Serve HLS segment files"""
    try:
        segment_path = os.path.join(Config.HLS_OUTPUT_DIR, filename)
        
        if os.path.exists(segment_path) and filename.endswith('.ts'):
            return send_file(segment_path, mimetype='video/mp2t')
        else:
            return jsonify({
                'success': False,
                'error': 'Segment not found'
            }), 404
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
