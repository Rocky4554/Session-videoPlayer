const API_BASE_URL = 'http://localhost:5000/api';

export const sessionAPI = {
  createSession: async (baseUrl) => {
    const response = await fetch(`${API_BASE_URL}/sessions/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseUrl })
    });
    return response.json();
  },

  getSession: async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}`);
    return response.json();
  },

  joinSession: async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  },

  endSession: async (sessionId) => {
    const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}/end`, {
      method: 'PATCH'
    });
    return response.json();
  }
};