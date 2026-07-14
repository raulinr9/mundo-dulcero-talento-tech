import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

export function Login() {
  const { iniciarSesion, registrarUsuario } = useAuth(); // Traemos las funciones de tu contexto
  
  // Estados para guardar lo que el usuario escribe
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Estado para alternar entre "Login" y "Registro"
  const [esRegistro, setEsRegistro] = useState(false);
  
  // Estado para manejar mensajes de error
  const [error, setError] = useState(null);

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página recargue
    setError(null);     // Limpiamos errores previos

    try {
      if (esRegistro) {
        await registrarUsuario(email, password);
        alert("¡Cuenta creada con éxito!");
      } else {
        await iniciarSesion(email, password);
        alert("¡Sesión iniciada!");
      }
    } catch (error) {
      console.error("Detalle del error:", error);
      // Borramos los if/else temporalmente para que la pantalla nos diga la causa exacta:
      setError("Error de Firebase: " + error.code);
    }
  };

  return (
    <div className={styles.contenedorLogin}>
      <h2>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
      
      <form onSubmit={handleSubmit} className={styles.formulario}>
        <div className={styles.campo}>
          <label>Correo Electrónico:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        
        <div className={styles.campo}>
          <label>Contraseña:</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
        </div>

        {/* Mostramos el error en rojo si existe */}
        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.botonPrincipal}>
          {esRegistro ? 'Registrarme' : 'Ingresar'}
        </button>
      </form>

      {/* Botón para cambiar de modo */}
      <button 
        type="button"
        className={styles.botonSecundario} 
        onClick={() => setEsRegistro(!esRegistro)}
      >
        {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
      </button>
    </div>
  );
}