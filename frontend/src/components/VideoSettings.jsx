import React from 'react';

const VideoSettings = ({ showSettings }) => {
  if (!showSettings) return null;

  return (
    <div className="bg-gray-800 p-4 border-t border-gray-700">
      <h3 className="text-white font-semibold mb-3">⚙️ Video Settings</h3>
      <div className="space-y-2 text-white text-sm">
        <div className="flex justify-between">
          <span>Quality:</span>
          <select className="bg-gray-700 px-2 py-1 rounded">
            <option>Auto</option>
            <option>1080p</option>
            <option>720p</option>
            <option>480p</option>
          </select>
        </div>
        <div className="flex justify-between">
          <span>Playback Speed:</span>
          <select className="bg-gray-700 px-2 py-1 rounded">
            <option>1x</option>
            <option>1.25x</option>
            <option>1.5x</option>
            <option>2x</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default VideoSettings;