import React from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-react';
import { formatTime } from '../utils/helpers';

const VideoControls = ({
  isPlaying,
  isMuted,
  volume,
  currentTime,
  duration,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onSeek,
  onToggleFullscreen,
  onToggleSettings
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">

      <input
        type="range"
        min="0"
        max={duration || 0}
        value={currentTime}
        onChange={(e) => onSeek(parseFloat(e.target.value))}
        className="w-full mb-3 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentTime / duration) * 100}%, #4b5563 ${(currentTime / duration) * 100}%, #4b5563 100%)`
        }}
      />

      <div className="flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
     
          <button
            onClick={onTogglePlay}
            className="hover:bg-gray-700 p-2 rounded-full transition"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
          </button>

      
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleMute}
              className="hover:bg-gray-700 p-2 rounded-full transition"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
            />
          </div>

    
          <span className="text-sm">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-2">
       
          <button
            onClick={onToggleSettings}
            className="hover:bg-gray-700 p-2 rounded-full transition"
          >
            <Settings size={20} />
          </button>

        
          <button
            onClick={onToggleFullscreen}
            className="hover:bg-gray-700 p-2 rounded-full transition"
          >
            <Maximize size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoControls;