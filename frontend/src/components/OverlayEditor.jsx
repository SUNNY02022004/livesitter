import React, { useState, useEffect } from 'react';
import { overlayApi } from '../api/overlayApi';
import './OverlayEditor.css';

const OverlayEditor = ({ 
  selectedOverlay, 
  onOverlayUpdate, 
  onOverlayCreate, 
  onOverlayDelete,
  onOverlaySelect 
}) => {
  const [formData, setFormData] = useState({
    overlay_type: 'text',
    content: '',
    position_x: 10,
    position_y: 10,
    width: 200,
    height: 50,
    opacity: 1.0,
    z_index: 1
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Update form when selected overlay changes
  useEffect(() => {
    if (selectedOverlay) {
      setFormData({
        overlay_type: selectedOverlay.overlay_type || 'text',
        content: selectedOverlay.content || '',
        position_x: selectedOverlay.position_x || 10,
        position_y: selectedOverlay.position_y || 10,
        width: selectedOverlay.width || 200,
        height: selectedOverlay.height || 50,
        opacity: selectedOverlay.opacity || 1.0,
        z_index: selectedOverlay.z_index || 1
      });
      setIsEditing(true);
    } else {
      setFormData({
        overlay_type: 'text',
        content: '',
        position_x: 10,
        position_y: 10,
        width: 200,
        height: 50,
        opacity: 1.0,
        z_index: 1
      });
      setIsEditing(false);
    }
  }, [selectedOverlay]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEditing && selectedOverlay) {
        // Update existing overlay
        const response = await overlayApi.updateOverlay(selectedOverlay._id, formData);
        onOverlayUpdate(response.data);
      } else {
        // Create new overlay
        const response = await overlayApi.createOverlay(formData);
        onOverlayCreate(response.data);
      }
      
      // Reset form after successful creation
      if (!isEditing) {
        setFormData({
          overlay_type: 'text',
          content: '',
          position_x: 10,
          position_y: 10,
          width: 200,
          height: 50,
          opacity: 1.0,
          z_index: 1
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedOverlay || !window.confirm('Are you sure you want to delete this overlay?')) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await overlayApi.deleteOverlay(selectedOverlay._id);
      onOverlayDelete(selectedOverlay._id);
      onOverlaySelect(null); // Deselect after deletion
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    onOverlaySelect(null);
    setIsEditing(false);
    setFormData({
      overlay_type: 'text',
      content: '',
      position_x: 10,
      position_y: 10,
      width: 200,
      height: 50,
      opacity: 1.0,
      z_index: 1
    });
  };

  return (
    <div className="overlay-editor">
      <div className="editor-header">
        <h3>{isEditing ? 'Edit Overlay' : 'Add New Overlay'}</h3>
        {isEditing && (
          <button 
            type="button" 
            onClick={handleCancel}
            className="btn btn-secondary btn-sm"
          >
            Cancel
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="overlay-form">
        <div className="form-group">
          <label className="form-label">Overlay Type</label>
          <select
            name="overlay_type"
            value={formData.overlay_type}
            onChange={handleInputChange}
            className="form-control"
            required
          >
            <option value="text">Text</option>
            <option value="image">Image</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">
            {formData.overlay_type === 'text' ? 'Text Content' : 'Image URL'}
          </label>
          {formData.overlay_type === 'text' ? (
            <textarea
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              className="form-control"
              placeholder="Enter your text here..."
              rows="3"
              required
            />
          ) : (
            <input
              type="url"
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              className="form-control"
              placeholder="https://example.com/image.png"
              required
            />
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Position X (%)</label>
            <input
              type="number"
              name="position_x"
              value={formData.position_x}
              onChange={handleInputChange}
              className="form-control"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Position Y (%)</label>
            <input
              type="number"
              name="position_y"
              value={formData.position_y}
              onChange={handleInputChange}
              className="form-control"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Width (px)</label>
            <input
              type="number"
              name="width"
              value={formData.width}
              onChange={handleInputChange}
              className="form-control"
              min="10"
              max="800"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Height (px)</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleInputChange}
              className="form-control"
              min="10"
              max="600"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Opacity</label>
            <input
              type="range"
              name="opacity"
              value={formData.opacity}
              onChange={handleInputChange}
              className="form-control range-slider"
              min="0"
              max="1"
              step="0.1"
            />
            <span className="range-value">{(formData.opacity * 100).toFixed(0)}%</span>
          </div>
          <div className="form-group">
            <label className="form-label">Z-Index</label>
            <input
              type="number"
              name="z_index"
              value={formData.z_index}
              onChange={handleInputChange}
              className="form-control"
              min="1"
              max="100"
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className={`btn ${isEditing ? 'btn-primary' : 'btn-success'}`}
            disabled={loading || !formData.content.trim()}
          >
            {loading ? 'Saving...' : (isEditing ? 'Update Overlay' : 'Add Overlay')}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={handleDelete}
              className="btn btn-danger"
              disabled={loading}
            >
              {loading ? 'Deleting...' : 'Delete Overlay'}
            </button>
          )}
        </div>
      </form>

      {/* Preview section */}
      <div className="overlay-preview">
        <h4>Preview</h4>
        <div className="preview-container">
          {formData.overlay_type === 'text' ? (
            <div 
              className="preview-text"
              style={{
                opacity: formData.opacity,
                fontSize: `${Math.min(formData.height / 3, 16)}px`,
                maxWidth: `${formData.width}px`,
                maxHeight: `${formData.height}px`
              }}
            >
              {formData.content || 'Sample text'}
            </div>
          ) : (
            <div 
              className="preview-image"
              style={{
                opacity: formData.opacity,
                width: `${Math.min(formData.width, 200)}px`,
                height: `${Math.min(formData.height, 100)}px`
              }}
            >
              {formData.content ? (
                <img 
                  src={formData.content} 
                  alt="Preview" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
              ) : null}
              <div className="preview-placeholder" style={{display: formData.content ? 'none' : 'block'}}>
                Image Preview
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OverlayEditor;
