// frontend/api/upload-video.js
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';
import { getFirestore } from 'firebase-admin/firestore'; // Para guardar la URL en Firestore
import { v4 as uuidv4 } from 'uuid';

// Inicializa Firebase Admin SDK (solo una vez por instancia de función)
const serviceAccount = JSON.parse(process.env.FIREBASE_CREDENTIALS_JSON);
if (!getApps().length) {
  initializeApp({
    credential: cert(serviceAccount),
    storageBucket: "vigilia-bac9b.appspot.com" // ¡IMPORTANTE! Tu Storage Bucket de Firebase
  });
}
const bucket = getStorage().bucket();
const dbAdmin = getFirestore(); // Inicializa Firestore Admin para guardar metadatos

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {

      if (!req.body || req.body.length === 0) {
        return res.status(400).json({ message: "No se proporcionó ningún archivo de video." });
      }

      const contentType = req.headers['content-type'] || 'video/webm'; // Obtener el Content-Type real
      const fileExtension = contentType.split('/')[1] || 'webm'; // Extraer extensión (ej. webm)
      const uniqueFileName = `videos/${uuidv4()}.${fileExtension}`;

      const file = bucket.file(uniqueFileName);
      const stream = file.createWriteStream({
        metadata: {
          contentType: contentType,
        },
      });

      // Manejar errores del stream de carga
      stream.on('error', (err) => {
        console.error('Error al subir a Firebase Storage:', err);
        res.status(500).json({ message: 'Error al subir video a Storage: ' + err.message });
      });

      stream.on('finish', async () => {
        // Hacer el archivo público
        await file.makePublic();
        const publicUrl = `https://storage.googleapis.com/${bucket.name}/${uniqueFileName}`;

        // Guardar metadatos del video en Firestore
        const cameraData = {
          name: `Cámara Grabada ${new Date().toLocaleString()}`,
          url: publicUrl,
          uploadedAt: new Date(),
          // userId: req.auth?.uid, // Si tuvieras autenticación en la API y quisieras vincular al usuario
        };
        await dbAdmin.collection('cameras').add(cameraData); // Añade a la colección 'cameras'

        console.log("Video subido y metadatos guardados. URL:", publicUrl);
        res.status(200).json({ url: publicUrl, cameraData });
      });

      // Enviar el cuerpo de la petición al stream de Firebase Storage
      stream.end(req.body);

    } catch (error) {
      console.error("Error general en upload-video:", error);
      res.status(500).json({ message: 'Error interno del servidor al procesar video.' });
    }
  } else {
    res.status(405).json({ message: 'Método no permitido. Usa POST.' });
  }
}