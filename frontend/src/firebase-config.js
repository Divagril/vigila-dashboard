import { initializeApp } from "firebase/app";
// *** NECESITAS IMPORTAR getAuth y getFirestore ***
import { getAuth } from "firebase/auth";           // <--- ¡AÑADIDO!
import { getFirestore } from "firebase/firestore"; // <--- ¡AÑADIDO!
// import { getAnalytics } from "firebase/analytics"; // Puedes mantenerlo si planeas usar Analytics, pero no es esencial para Auth/Firestore

// Tu configuración de Firebase para tu app web (copiada de la consola)
const firebaseConfig = {
  apiKey: "AIzaSyDbRKzwppHtIhNYhcMxdGg33zm6ETXwQNk", // ¡ASEGÚRATE DE QUE ESTA ES TU CLAVE REAL!
  authDomain: "vigilia-bac9b.firebaseapp.com",
  projectId: "vigilia-bac9b",
  // CORRECCIÓN: Para storageBucket en la configuración del CLIENTE, usualmente es project-id.appspot.com
  storageBucket: "vigilia-bac9b.appspot.com", // <--- ¡CORREGIDO!
  messagingSenderId: "723127749833",
  appId: "1:723127749833:web:e79acfe63f783bffd31118",
  measurementId: "G-D7E8KVDSBQ" // Opcional, si lo copiaste de Firebase
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// *** NECESITAS INICIALIZAR Y EXPORTAR getAuth y getFirestore ***
export const auth = getAuth(app);           // <--- ¡AÑADIDO!
export const db = getFirestore(app);       // <--- ¡AÑADIDO!
// const analytics = getAnalytics(app); // Si no lo exportas, no podrás usarlo directamente en otros componentes.

export default app;