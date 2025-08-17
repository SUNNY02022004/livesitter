import os

class Config:
    """Base configuration class"""
    MONGO_URI = os.environ.get('MONGO_URI') or 'mongodb://localhost:27017/livesitter'
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'your-secret-key-here'
    
    # RTSP to HLS conversion settings
    FFMPEG_PATH = os.environ.get('FFMPEG_PATH') or 'ffmpeg'
    HLS_OUTPUT_DIR = os.path.join(os.path.dirname(__file__), 'static', 'hls')
    HLS_SEGMENT_TIME = 6
    HLS_LIST_SIZE = 5
    
    # Default RTSP URL for testing
    DEFAULT_RTSP_URL = 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov'

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}
