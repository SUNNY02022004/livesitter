import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Overlay API functions
export const overlayApi = {
  // Get all overlays
  getOverlays: async () => {
    try {
      const response = await api.get('/overlays');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch overlays: ${error.message}`);
    }
  },

  // Get a specific overlay by ID
  getOverlay: async (id) => {
    try {
      const response = await api.get(`/overlays/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch overlay: ${error.message}`);
    }
  },

  // Create a new overlay
  createOverlay: async (overlayData) => {
    try {
      const response = await api.post('/overlays', overlayData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create overlay: ${error.message}`);
    }
  },

  // Update an existing overlay
  updateOverlay: async (id, overlayData) => {
    try {
      const response = await api.put(`/overlays/${id}`, overlayData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update overlay: ${error.message}`);
    }
  },

  // Delete an overlay
  deleteOverlay: async (id) => {
    try {
      const response = await api.delete(`/overlays/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete overlay: ${error.message}`);
    }
  },
};

// Stream API functions
export const streamApi = {
  // Start RTSP stream conversion
  startStream: async (rtspUrl) => {
    try {
      const response = await api.post('/stream/start', { rtsp_url: rtspUrl });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to start stream: ${error.message}`);
    }
  },

  // Stop stream conversion
  stopStream: async () => {
    try {
      const response = await api.post('/stream/stop');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to stop stream: ${error.message}`);
    }
  },

  // Get stream status
  getStreamStatus: async () => {
    try {
      const response = await api.get('/stream/status');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to get stream status: ${error.message}`);
    }
  },

  // Get HLS playlist URL
  getHlsUrl: () => {
    return `${API_BASE_URL}/stream/playlist.m3u8`;
  },
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error(`Health check failed: ${error.message}`);
  }
};

export default api;
