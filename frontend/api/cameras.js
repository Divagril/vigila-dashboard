// frontend/api/cameras.js
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const serviceAccount = JSON.parse(process.env.FIREBASE_CREDENTIALS_JSON);

if (!getApps().length) { 
  initializeApp({
    credential: cert(serviceAccount),
    storageBucket: "vigilia-bac9b.appspot.com" 
  });

}
const dbAdmin = getFirestore();

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const camerasSnapshot = await dbAdmin.collection('cameras').get();
      const cameras = camerasSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.status(200).json(cameras);
    } catch (error) {
      console.error("Error fetching cameras:", error);
      res.status(500).json({ message: 'Error al obtener cámaras' });
    }
  }
  }