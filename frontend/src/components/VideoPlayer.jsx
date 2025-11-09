import React from 'react';
import VideoControls from './VideoControls';
import VideoSettings from './VideoSettings';

const VideoPlayer = ({ videoControls }) => {
  const {
    videoRef,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    showSettings,
    setShowSettings,
    togglePlay,
    toggleMute,
    handleVolumeChange,
    toggleFullscreen,
    handleTimeUpdate,
    handleLoadedMetadata,
    handleSeek,
    setIsPlaying
  } = videoControls;

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-black rounded-xl overflow-hidden shadow-2xl">
        <div className="relative">
          <video
            ref={videoRef}
            className="w-full aspect-video bg-black"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
          >
            <source 
              src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>

          <VideoControls
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            currentTime={currentTime}
            duration={duration}
            onTogglePlay={togglePlay}
            onToggleMute={toggleMute}
            onVolumeChange={handleVolumeChange}
            onSeek={handleSeek}
            onToggleFullscreen={toggleFullscreen}
            onToggleSettings={() => setShowSettings(!showSettings)}
          />
        </div>

        <VideoSettings showSettings={showSettings} />
      </div>
    </div>
  );
};

export default VideoPlayer;
