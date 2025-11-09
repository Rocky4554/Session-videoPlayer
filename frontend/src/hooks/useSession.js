import { useState, useEffect } from 'react';
import { sessionAPI } from '../services/api';

export const useSession = () => {
  const [view, setView] = useState('start');
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createSession = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await sessionAPI.createSession(window.location.origin);
      
      if (result.success) {
        setSession(result.data);
        setView('admin');
        
        await navigator.clipboard.writeText(result.data.userurl);
        alert(' Session created!\n\n📋 Student URL copied to clipboard:\n' + result.data.userurl);
      } else {
        throw new Error(result.message || 'Failed to create session');
      }
    } catch (err) {
      console.error('Error creating session:', err);
      setError('Failed to create session. Make sure backend server is running on port 5000.');
      alert(' Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadSession = async (sessionId) => {
    setLoading(true);
    setError(null);

    try {
      const result = await sessionAPI.getSession(sessionId);

      if (result.success) {
        setSession(result.data);
        await sessionAPI.joinSession(sessionId);
        setView('student');
      } else {
        throw new Error(result.message || 'Session not found');
      }
    } catch (err) {
      console.error('Error loading session:', err);
      setError('Session not found or expired. Make sure backend server is running.');
      alert(' Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const endSession = async () => {
    if (window.confirm('Are you sure you want to end this session?')) {
      try {
        const result = await sessionAPI.endSession(session.unique_id);
        
        if (result.success) {
          alert('Session ended successfully!');
          window.location.href = '/';
        }
      } catch (err) {
        console.error('Error ending session:', err);
        alert('Failed to end session');
      }
    }
  };


  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session');
    
    if (sessionId) {
      loadSession(sessionId);
    }
  }, []);

  return {
    view,
    session,
    loading,
    error,
    createSession,
    loadSession,
    endSession
  };
};