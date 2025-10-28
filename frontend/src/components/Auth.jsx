// frontend/src/components/Auth.jsx
import React, { useState } from 'react';
import { auth } from '../firebase-config'; // Importa la instancia de auth desde tu configuración
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isRegistering, setIsRegistering] = useState(true); // Para alternar entre registro y login

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Limpiar errores anteriores

    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert('¡Registro exitoso! Ya puedes iniciar sesión.');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert('¡Inicio de sesión exitoso!');
      }
      setEmail('');
      setPassword('');
    } catch (err) {
      console.error("Error de autenticación:", err.message);
      setError(err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert('Sesión cerrada correctamente.');
    } catch (err) {
      console.error("Error al cerrar sesión:", err.message);
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h3>{isRegistering ? 'Registrarse' : 'Iniciar Sesión'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {isRegistering ? 'Registrar' : 'Acceder'}
        </button>
      </form>
      <button
        onClick={() => setIsRegistering(!isRegistering)}
        style={{ marginTop: '15px', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}
      >
        {isRegistering ? '¿Ya tienes una cuenta? Iniciar Sesión' : '¿No tienes una cuenta? Registrarse'}
      </button>
      <div style={{ marginTop: '20px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
        <h4>Estado de la sesión</h4>
        {auth.currentUser ? (
          <>
            <p>Usuario actual: {auth.currentUser.email}</p>
            <button onClick={handleLogout} style={{ padding: '10px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
              Cerrar Sesión
            </button>
          </>
        ) : (
          <p>No hay sesión activa.</p>
        )}
      </div>
    </div>
  );
};

export default Auth;