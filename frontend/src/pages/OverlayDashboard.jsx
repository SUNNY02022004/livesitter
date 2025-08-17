import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import OverlayEditor from '../components/OverlayEditor';
import { overlayApi } from '../api/overlayApi';
import './OverlayDashboard.css';

const OverlayDashboard = () => {
  const [overlays, setOverlays] = useState([]);
  const [selectedOverlay, setSelectedOverlay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(true);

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

  const handleOverlayCreate = (newOverlay) => {
    setOverlays(prev => [...prev, newOverlay]);
    setSelectedOverlay(null);
  };

  const handleOverlayUpdate = (updatedOverlay) => {
    setOverlays(prev =>
      prev.map(overlay =>
        overlay._id === updatedOverlay._id ? updatedOverlay : overlay
      )
    );
    setSelectedOverlay(updatedOverlay);
  };

  const handleOverlayDelete = (deletedId) => {
    setOverlays(prev => prev.filter(overlay => overlay._id !== deletedId));
    setSelectedOverlay(null);
  };

  const handleOverlaySelect = (overlay) => {
    setSelectedOverlay(overlay);
  };

  const handleOverlayListClick = (overlay) => {
    setSelectedOverlay(selectedOverlay?._id === overlay._id ? null : overlay);
  };

  return (
    <div className="overlay-dashboard">
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1>🎛️ Overlay Dashboard</h1>
          <p>Manage your livestream overlays</p>
          <nav className="navigation">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/dashboard" className="nav-link active">Dashboard</Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {/* Controls */}
          <div className="dashboard-controls">
            <button
              onClick={() => setShowVideoPlayer(!showVideoPlayer)}
              className="btn btn-secondary"
            >
              {showVideoPlayer ? 'Hide' : 'Show'} Video Player
            </button>
            <button
              onClick={loadOverlays}
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Refreshing...' : 'Refresh Overlays'}
            </button>
          </div>

          {/* Dashboard Layout */}
          <div className={`dashboard-layout ${showVideoPlayer ? 'with-video' : 'editor-only'}`}>
            {/* Video Player Section */}
            {showVideoPlayer && (
              <div className="video-section">
                <div className="section-header">
                  <h3>Live Preview</h3>
                  <p>Click on overlays to select and edit them</p>
                </div>
                <VideoPlayer
                  overlays={overlays}
                  selectedOverlay={selectedOverlay}
                  onOverlaySelect={handleOverlaySelect}
                  onOverlayUpdate={handleOverlayUpdate}
                />
              </div>
            )}

            {/* Overlay Management Section */}
            <div className="management-section">
              {/* Overlay List */}
              <div className="overlay-list-section">
                <div className="section-header">
                  <h3>Overlays ({overlays.length})</h3>
                  {error && (
                    <div className="error-badge">
                      Error loading overlays
                    </div>
                  )}
                </div>

                {loading ? (
                  <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading overlays...</p>
                  </div>
                ) : overlays.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <h4>No overlays yet</h4>
                    <p>Create your first overlay using the editor below</p>
                  </div>
                ) : (
                  <div className="overlay-list">
                    {overlays.map((overlay) => (
                      <div
                        key={overlay._id}
                        className={`overlay-item ${selectedOverlay?._id === overlay._id ? 'selected' : ''}`}
                        onClick={() => handleOverlayListClick(overlay)}
                      >
                        <div className="overlay-preview-mini">
                          {overlay.overlay_type === 'text' ? (
                            <div className="text-preview">📝</div>
                          ) : (
                            <div className="image-preview">🖼️</div>
                          )}
                        </div>
                        <div className="overlay-info">
                          <div className="overlay-title">
                            {overlay.overlay_type === 'text' ? 'Text' : 'Image'} Overlay
                          </div>
                          <div className="overlay-content">
                            {overlay.overlay_type === 'text' 
                              ? overlay.content.substring(0, 30) + (overlay.content.length > 30 ? '...' : '')
                              : 'Image overlay'
                            }
                          </div>
                          <div className="overlay-position">
                            Position: ({overlay.position_x.toFixed(1)}%, {overlay.position_y.toFixed(1)}%)
                          </div>
                        </div>
                        <div className="overlay-actions">
                          <span className="overlay-type-badge">
                            {overlay.overlay_type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Overlay Editor */}
              <div className="editor-section">
                <OverlayEditor
                  selectedOverlay={selectedOverlay}
                  onOverlayCreate={handleOverlayCreate}
                  onOverlayUpdate={handleOverlayUpdate}
                  onOverlayDelete={handleOverlayDelete}
                  onOverlaySelect={handleOverlaySelect}
                />
              </div>
            </div>
          </div>

          {/* Help Section */}
          <section className="help-section">
            <h3>How to Use</h3>
            <div className="help-grid">
              <div className="help-item">
                <h4>1. Create Overlays</h4>
                <p>Use the editor to create text or image overlays with custom properties.</p>
              </div>
              <div className="help-item">
                <h4>2. Position Overlays</h4>
                <p>Drag overlays on the video player or use the position controls in the editor.</p>
              </div>
              <div className="help-item">
                <h4>3. Edit Properties</h4>
                <p>Click on overlays in the list or on the video to edit their properties.</p>
              </div>
              <div className="help-item">
                <h4>4. Save Changes</h4>
                <p>All changes are automatically saved and will persist across sessions.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default OverlayDashboard;
