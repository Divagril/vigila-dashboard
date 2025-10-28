// frontend/src/components/CameraPlayer.jsx
import React from 'react';

const CameraPlayer = ({ camera }) => {
  return (
    <div className="camera-feed">
      <div className="camera-header">
        <span>{camera.name}</span>
        <span className="rec-indicator">● REC</span>
      </div>
      <div className="player-wrapper">
        <video
          className="react-player"
          src={camera.url}      // La URL del video (ahora viene de Firestore o Storage)
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    </div>
  );
};

export default React.memo(CameraPlayer);