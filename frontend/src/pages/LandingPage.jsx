import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import { overlayApi } from '../api/overlayApi';
import './LandingPage.css';

const LandingPage = () => {
  const [overlays, setOverlays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load overlays on component mount
  useEffect(() => {
    loadOverlays();
  }, []);

  const loadOverlays = async () => {
    try {
      setLoading(true);
      const response = await overlayApi.getOverlays();
      setOverlays(response.data || []);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load overlays:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayUpdate = (updatedOverlay) => {
    setOverlays(prevOverlays =>
      prevOverlays.map(overlay =>
        overlay._id === updatedOverlay._id ? updatedOverlay : overlay
      )
    );
  };

  return (
    <div className="landing-page">
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>🎥 Livesitter</h1>
          <p>RTSP Livestream with Custom Overlays</p>
          <nav className="navigation">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/dashboard" className="nav-link">Overlay Dashboard</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="main-content">
          <div className="welcome-section">
            <h2>Welcome to Livesitter</h2>
            <p>
              Experience real-time RTSP livestreaming with custom overlay management. 
              Add text and image overlays to enhance your streaming experience.
            </p>
          </div>

          {/* Video Player Section */}
          <section className="video-section">
            <div className="video-container">
              <VideoPlayer
                overlays={overlays}
                onOverlayUpdate={handleOverlayUpdate}
              />
            </div>
            
            {loading && (
              <div className="loading-message">
                <div className="spinner"></div>
                <p>Loading overlays...</p>
              </div>
            )}

            {error && (
              <div className="error-message">
                <p>Failed to load overlays: {error}</p>
                <button onClick={loadOverlays} className="btn btn-primary">
                  Retry
                </button>
              </div>
            )}
          </section>

          {/* Features Section */}
          <section className="features-section">
            <h3>Features</h3>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🎬</div>
                <h4>RTSP Streaming</h4>
                <p>Real-time streaming from RTSP sources with HLS conversion for browser compatibility.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📝</div>
                <h4>Text Overlays</h4>
                <p>Add custom text overlays with adjustable position, size, and transparency.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🖼️</div>
                <h4>Image Overlays</h4>
                <p>Insert logo images and graphics as overlays on your livestream.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🎛️</div>
                <h4>Full Control</h4>
                <p>Drag, resize, and manage overlays with intuitive controls and real-time updates.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">💾</div>
                <h4>Save Settings</h4>
                <p>Create, update, and delete overlay configurations with persistent storage.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h4>Real-time</h4>
                <p>Instant overlay updates without interrupting the video stream.</p>
              </div>
            </div>
          </section>

          {/* Quick Start Section */}
          <section className="quick-start">
            <h3>Quick Start</h3>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Click Play</h4>
                  <p>Start the livestream by clicking the play button on the video player above.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Manage Overlays</h4>
                  <p>Visit the <Link to="/dashboard">Overlay Dashboard</Link> to create and edit overlays.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Customize</h4>
                  <p>Drag overlays on the video, adjust their properties, and save your settings.</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="cta-section">
            <h3>Ready to Get Started?</h3>
            <p>Create your first overlay and enhance your livestream experience.</p>
            <Link to="/dashboard" className="btn btn-primary btn-large">
              Open Overlay Dashboard
            </Link>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>&copy; 2024 Livesitter. Built with React, Flask, and MongoDB.</p>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;
