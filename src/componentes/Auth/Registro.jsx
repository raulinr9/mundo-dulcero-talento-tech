import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase'; // Asegúrate de que esta ruta apunte bien a tu firebase.js

export function Registro() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const manejarRegistro = async (e) => {
    e.preventDefault();
    try {
      // Esta es la magia de Firebase para crear una cuenta nueva
      await createUserWithEmailAndPassword(auth, email, password);
      // No necesitamos redirigir a mano, App.jsx lo hará automáticamente al detectar el nuevo usuario
    } catch (error) {
      console.error(error);
      setError('Hubo un error al crear la cuenta. Verifica que el correo sea válido y la contraseña tenga al menos 6 caracteres.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '2rem', background: 'white', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Crear Cuenta Nueva</h2>
      
      {error && <p style={{ color: '#ff4d4f', fontSize: '0.9rem', marginBottom: '1rem' }}>{error}</p>}
      
      <form onSubmit={manejarRegistro} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ textAlign: 'left' }}>
          <label style={{ fontSize: '0.9rem', color: '#333' }}>Correo Electrónico:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.3rem', borderRadius: '4px', border: '1px solid #ccc' }} 
          />
        </div>

        <div style={{ textAlign: 'left' }}>
          <label style={{ fontSize: '0.9rem', color: '#333' }}>Contraseña (Mín. 6 caracteres):</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.3rem', borderRadius: '4px', border: '1px solid #ccc' }} 
          />
        </div>

        <button 
          type="submit" 
          style={{ padding: '0.8rem', background: '#ff6b81', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginTop: '1rem', transition: 'background 0.3s' }}
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}