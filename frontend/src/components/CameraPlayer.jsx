import React from 'react';

// NO MÁS import ReactPlayer. No lo necesitamos.

const CameraPlayer = ({ camera }) => {
  return (
    <div className="camera-feed">
      <div className="camera-header">
        <span>{camera.name}</span>
        <span className="rec-indicator">● REC</span>
      </div>
      <div className="player-wrapper">
        {/* --- ¡LA SOLUCIÓN! Usamos la etiqueta <video> nativa de HTML --- */}
        <video
          className="react-player" // Mantenemos la clase para que el CSS funcione
          src={camera.url}      // La URL del video local
          autoPlay              // Equivalente a playing={true}
          muted                 // Equivalente a muted={true}
          loop                  // Equivalente a loop={true}
          playsInline           // Equivalente a playsinline={true}
        />
      </div>
    </div>
  );
};

// Seguimos usando React.memo para una buena optimización
export default React.memo(CameraPlayer);