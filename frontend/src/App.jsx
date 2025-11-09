import React from 'react';
import { useSession } from './hooks/useSession';
import { useVideoControls } from './hooks/useVideoControls';
import StartScreen from './components/StartScreen';
import LoadingScreen from './components/LoadingScreen';
import SessionHeader from './components/SessionHeader';
import VideoPlayer from './components/VideoPlayer';

const App = () => {
  const { view, session, loading, error, createSession, endSession } = useSession();
  const videoControls = useVideoControls();


  if (view === 'start') {
    return (
       <div className="w-full"> 
      <StartScreen 
        onStartSession={createSession}
        loading={loading}
        error={error}
      />
    </div>
    );
  }


  if (loading) {
    return <LoadingScreen />;
  }


  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <SessionHeader 
        view={view}
        session={session}
        onEndSession={endSession}
      />

      <VideoPlayer videoControls={videoControls} />

 
      <div className="bg-gray-800 p-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          {view === 'admin' ? (
            <p> You are the session admin. Share the link above with students to join this live session.</p>
          ) : (
            <p> Connected to live session. Enjoy full video controls.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;