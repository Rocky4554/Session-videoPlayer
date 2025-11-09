// components/StartScreen.jsx

import React from 'react';

const StartScreen = ({ onStartSession, loading, error }) => {
  return (
    <div 
      className="bg-black" 
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full" style={{ maxWidth: '28rem' }}>
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎥</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Live Session</h1>
          <p className="text-gray-600">Start a new video session and share with students</p>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <button
          onClick={onStartSession}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Creating Session...' : 'START SESSION'}
        </button>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-2">📋 How it works:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Click START SESSION to create a new session</li>
            <li>• Share the generated URL with students</li>
            <li>• Both admin and students get full video controls</li>
            <li>• Sessions are stored in MongoDB database</li>
          </ul>
        </div>

       
      </div>
    </div>
  );
};

export default StartScreen;