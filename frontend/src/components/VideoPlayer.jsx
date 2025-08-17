import React, { useRef, useEffect, useState } from 'react';
import Hls from 'hls.js';
import { streamApi } from '../api/overlayApi';
import './VideoPlayer.css';

const VideoPlayer = ({ 
  rtspUrl = 'rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov',
  overlays = [],
  onOverlaySelect,
  selectedOverlay,
  onOverlayUpdate
}) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [streamStarted, setStreamStarted] = useState(false);

  // Initialize HLS player
  useEffect(() => {
    if (videoRef.current && streamStarted) {
      if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: false,
        });
        
        hlsRef.current = hls;
        
        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          console.log('HLS media attached');
        });

        hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
          console.log('HLS manifest parsed, levels:', data.levels);
          setIsLoading(false);
          setError(null);
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          console.error('HLS error:', data);
          if (data.fatal) {
            setError('Failed to load video stream');
            setIsLoading(false);
          }
        });

        const hlsUrl = streamApi.getHlsUrl();
        hls.loadSource(hlsUrl);
        hls.attachMedia(videoRef.current);
      } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
        // Native HLS support (Safari)
        const hlsUrl = streamApi.getHlsUrl();
        videoRef.current.src = hlsUrl;
        setIsLoading(false);
      } else {
        setError('HLS is not supported in this browser');
      }
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [streamStarted]);

  const startStream = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      await streamApi.startStream(rtspUrl);
      setStreamStarted(true);
      
      // Wait a moment for stream to start before playing
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play()
            .then(() => {
              setIsPlaying(true);
            })
            .catch((err) => {
              console.error('Play error:', err);
              setError('Failed to play video');
            });
        }
      }, 3000);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.error('Play error:', err);
            setError('Failed to play video');
          });
      }
    }
  };

  const handleVolumeChange = (e) => {
    if (videoRef.current) {
      videoRef.current.volume = e.target.value / 100;
    }
  };

  const handleOverlayClick = (overlay, e) => {
    e.stopPropagation();
    onOverlaySelect && onOverlaySelect(overlay);
  };

  const handleOverlayDrag = (overlay, e) => {
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const newX = ((e.clientX - containerRect.left) / containerRect.width) * 100;
    const newY = ((e.clientY - containerRect.top) / containerRect.height) * 100;

    const updatedOverlay = {
      ...overlay,
      position_x: Math.max(0, Math.min(100, newX)),
      position_y: Math.max(0, Math.min(100, newY))
    };

    onOverlayUpdate && onOverlayUpdate(updatedOverlay);
  };

  return (
    <div className="video-player-container">
      <div className="video-wrapper" ref={containerRef}>
        <video
          ref={videoRef}
          className="video-element"
          controls={false}
          muted
          playsInline
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onError={() => {
            setError('Video loading error');
            setIsLoading(false);
          }}
        />
        
        {/* Loading overlay */}
        {isLoading && (
          <div className="video-overlay loading-overlay">
            <div className="spinner"></div>
            <p>Loading stream...</p>
          </div>
        )}

        {/* Error overlay */}
        {error && (
          <div className="video-overlay error-overlay">
            <p>Error: {error}</p>
            <button onClick={startStream} className="btn btn-primary">
              Retry
            </button>
          </div>
        )}

        {/* Play button overlay */}
        {!streamStarted && !isLoading && !error && (
          <div className="video-overlay play-overlay">
            <button onClick={startStream} className="play-button">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="25" fill="rgba(0,0,0,0.7)" />
                <polygon points="23,18 23,42 42,30" fill="white" />
              </svg>
            </button>
            <p>Click to start livestream</p>
          </div>
        )}

        {/* Custom overlays */}
        {overlays.map((overlay) => (
          <div
            key={overlay._id}
            className={`draggable-overlay ${selectedOverlay?._id === overlay._id ? 'selected' : ''}`}
            style={{
              left: `${overlay.position_x}%`,
              top: `${overlay.position_y}%`,
              width: `${overlay.width}px`,
              height: `${overlay.height}px`,
              opacity: overlay.opacity,
              zIndex: overlay.z_index,
            }}
            onClick={(e) => handleOverlayClick(overlay, e)}
            onMouseDown={(e) => {
              e.preventDefault();
              const handleMouseMove = (moveEvent) => {
                handleOverlayDrag(overlay, moveEvent);
              };
              
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          >
            {overlay.overlay_type === 'text' ? (
              <div className="overlay-text">{overlay.content}</div>
            ) : (
              <img
                src={overlay.content}
                alt="Overlay"
                className="overlay-image"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>

      {/* Custom controls */}
      <div className="video-controls">
        <button
          onClick={togglePlayPause}
          className="control-button"
          disabled={!streamStarted || isLoading}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        
        <div className="volume-control">
          <span>🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            onChange={handleVolumeChange}
            className="volume-slider"
          />
        </div>

        <div className="stream-info">
          <span className={`status-indicator ${streamStarted ? 'live' : 'offline'}`}>
            {streamStarted ? 'LIVE' : 'OFFLINE'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
