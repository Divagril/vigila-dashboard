// frontend/src/components/CameraRecorder.jsx
import React, { useRef, useState } from 'react';

const CameraRecorder = ({ onVideoUpload }) => {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);
      setError(null);
    } catch (err) {
      console.error("Error al acceder a la cámara:", err);
      setError("No se pudo acceder a la cámara. Asegúrate de dar permisos.");
    }
  };

  const startRecording = () => {
    if (!stream) {
      setError("Inicia la cámara primero.");
      return;
    }
    setRecordedChunks([]); // Limpiar chunks anteriores
    mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' }); // Puedes cambiar el formato si necesitas otro

    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        setRecordedChunks((prev) => [...prev, event.data]);
      }
    };

    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      // Aquí enviaríamos el blob al backend
      console.log("Grabación finalizada. Blob creado:", blob);
      await uploadVideo(blob);
    };

    mediaRecorderRef.current.start();
    setIsRecording(true);
    setError(null);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const uploadVideo = async (videoBlob) => {
    try {
      // Usaremos una función serverless de Vercel para subir el video a Firebase Storage
      const response = await fetch('/api/upload-video', {
        method: 'POST',
        headers: {
          'Content-Type': videoBlob.type // Es importante enviar el Content-Type correcto
        },
        body: videoBlob // Envía el Blob directamente
      });

      if (!response.ok) {
        throw new Error(`Error en la carga: ${response.statusText}`);
      }

      const result = await response.json();
      console.log("Video subido exitosamente. URL:", result.url);
      alert("Video grabado y subido exitosamente!");
      if (onVideoUpload) {
        // Llama al callback para que Dashboard actualice su lista de cámaras
        onVideoUpload({ name: `Cámara Grabada ${new Date().toLocaleString()}`, url: result.url });
      }
    } catch (err) {
      console.error("Error al subir el video:", err);
      setError("Error al subir el video: " + err.message);
    }
  };

  // Limpiar el stream cuando el componente se desmonte
  React.useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);


  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f0f0f0', textAlign: 'center' }}>
      <h3>Grabar Nueva Cámara</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <video ref={videoRef} autoPlay muted style={{ width: '100%', maxWidth: '640px', backgroundColor: 'black', margin: '10px 0' }}></video>
      <div>
        <button onClick={startCamera} disabled={stream} style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {stream ? 'Cámara Activada' : 'Activar Cámara'}
        </button>
        <button onClick={startRecording} disabled={!stream || isRecording} style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {isRecording ? 'Grabando...' : 'Iniciar Grabación'}
        </button>
        <button onClick={stopRecording} disabled={!isRecording} style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Detener Grabación
        </button>
      </div>
    </div>
  );
};

export default CameraRecorder;