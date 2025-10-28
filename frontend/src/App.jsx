// frontend/src/App.jsx
import React, { useState, useEffect } from "react"; // Importa useState y useEffect
import Dashboard from "./components/Dashboard.jsx";
import Auth from "./components/Auth.jsx"; // Importa el componente Auth

import "./styles/dashboard.css";
// import "./styles/roadmap.css"; // Esto ya se importa en Dashboard, puedes quitarlo aquí si quieres
                                // o dejarlo si es global

import { auth } from './firebase-config'; // Importa la instancia de auth
import { onAuthStateChanged } from 'firebase/auth'; // Importa la función para escuchar cambios de auth

function App() {
  const [user, setUser] = useState(null); // Estado para el usuario autenticado
  const [loading, setLoading] = useState(true); // Estado para controlar la carga inicial de Firebase Auth

  useEffect(() => {
    // onAuthStateChanged es un listener que se ejecuta cuando el estado de autenticación cambia
    // y también una vez al inicio para verificar la sesión actual.
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // Actualiza el estado del usuario
      setLoading(false);    // Indica que la carga inicial de autenticación ha terminado
    });

    // Esta función de retorno se ejecuta cuando el componente se desmonta
    // para limpiar el listener y evitar fugas de memoria.
    return () => unsubscribe();
  }, []); // El array vacío asegura que el efecto se ejecute solo una vez al montar

  if (loading) {
    // Mientras Firebase Auth está verificando si hay una sesión activa,
    // puedes mostrar un cargador o un mensaje.
    return (
      <div className="App" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', fontSize: '1.5rem', color: '#333' }}>
        Cargando autenticación...
      </div>
    );
  }

  return (
    <div className="App">
      {user ? ( // Si hay un usuario logueado (user no es null), muestra el Dashboard
        <Dashboard />
      ) : ( // Si no hay un usuario logueado, muestra el componente de autenticación
        <Auth />
      )}
    </div>
  );
}

export default App;