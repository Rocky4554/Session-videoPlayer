import React from 'react';
import { copyToClipboard } from '../utils/helpers';

const SessionHeader = ({ view, session, onEndSession }) => {
  const handleCopyLink = async () => {
    const success = await copyToClipboard(session.userurl);
    if (success) {
      alert(' Student URL copied to clipboard!');
    }
  };

  return (
    <div className="bg-gray-800 p-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div>
          <h2 className="text-white font-bold text-xl">
            {view === 'admin' ? '🎥 Admin Session' : '👨‍🎓 Student View'}
          </h2>
          <p className="text-gray-400 text-sm">Session ID: {session?.unique_id}</p>
        </div>
        <div className="flex gap-2">
          {view === 'admin' && (
            <>
              <button
                onClick={handleCopyLink}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                 Copy Link
              </button>
              <button
                onClick={onEndSession}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
              >
                End Session
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SessionHeader;