import React from 'react';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">⏳</div>
        <p className="text-white text-xl">Loading session...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
