import { useCarrito } from '../../../context/CarritoContext';
import { useAuth } from '../../../context/AuthContext'; // Importamos la autenticación
import classes from './Navbar.module.css';
import logoImg from '../../../assets/mundoDulcero2.PNG'; // Tu imagen se mantiene intacta

function Navbar({ setVistaActual }) {
  const { totalCantidad } = useCarrito();
  const { usuario, cerrarSesion } = useAuth(); // Sacamos los datos del usuario

  return (
    <nav className={classes.navContainer}>
      
      {/* 1. SECCIÓN IZQUIERDA */}
      {/* 1. SECCIÓN IZQUIERDA */}
      <div className={classes.leftSection}>
        <span className={classes.navLink} style={{cursor: 'pointer'}} onClick={() => setVistaActual('tienda')}>Inicio</span>
        <span className={classes.navLink} style={{cursor: 'pointer'}} onClick={() => setVistaActual('contacto')}>Contacto</span>
        <span className={classes.navLink} style={{cursor: 'pointer'}} onClick={() => setVistaActual('nosotros')}>Nosotros</span>
      </div>

      {/* 2. SECCIÓN CENTRAL */}
      <div className={classes.centerSection}>
        <img 
          src={logoImg} 
          alt="Logo Mundo Dulcero" 
          className={classes.logoImagen}
          onClick={() => setVistaActual('tienda')}
        />
      </div>

      {/* 3. SECCIÓN DERECHA */}
      <div className={classes.rightSection}>
        
        {/* SI ESTAMOS LOGUEADOS: Mostramos un saludo y el botón de Salir */}
        {usuario ? (
          <>
            <span style={{ color: '#ff6b81', fontWeight: 'bold', fontSize: '1rem', marginRight: '10px' }}>
              Hola, {usuario.email.split('@')[0]}
            </span>
            {usuario.email === 'admin@mundodulcero.com' && (
              <button className={classes.navButton} onClick={() => setVistaActual('admin')}>Admin</button>
            )}
            <button className={classes.navButton} onClick={() => {
              cerrarSesion();
              setVistaActual('tienda');
            }}>Salir</button>
          </>
        ) : (
          /* SI NO ESTAMOS LOGUEADOS: Mostramos Ingresar y Registro */
          <>
            <button className={classes.navButton} onClick={() => setVistaActual('login')}>Ingresar</button>
            {/* AQUÍ ESTÁ EL CAMBIO: Ahora dice 'registro' */}
            <button className={classes.navButton} onClick={() => setVistaActual('registro')}>Registro</button>
          </>
        )}
        
        {/* BOTÓN DEL CARRITO */}
        <button className={classes.navButton} onClick={() => setVistaActual('carrito')}>
          🛒 {totalCantidad}
        </button>
      </div>

    </nav>
  );
}

export default Navbar;