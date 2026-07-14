import { useState, useEffect } from 'react';
import './App.css';
import { Layout } from './componentes/Layout/Layout';
import { TarjetaProducto } from './componentes/Producto/TarjetaProducto';
import { Login } from './componentes/Auth/Login';
import { Registro } from './componentes/Auth/Registro'; 
import { useAuth } from './context/AuthContext';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './config/firebase'; 
import { AdminPanel } from './componentes/Admin/AdminPanel'; 
import { Carrito } from './componentes/Carrito/Carrito'; 
import { Nosotros } from './componentes/Nosotros'; 
import { Contacto } from './componentes/Contacto'; 

// --- NUEVA IMPORTACIÓN DEL BANNER ---
import bannerDulces from './assets/mensajeMD.png'; 

function App() {
  const { usuario } = useAuth(); 
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true); 
  const [vistaActual, setVistaActual] = useState('tienda'); 

  const obtenerProductos = async () => {
    try {
      setCargando(true);
      const productosRef = collection(db, 'productos');
      const snapshot = await getDocs(productosRef);
      const listaProductos = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setProductos(listaProductos);
    } catch (error) {
      console.error("Error al cargar los postres:", error);
    } finally {
      setCargando(false); 
    }
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  // Truco: Cuando un usuario inicie sesión O se registre con éxito, lo regresamos a la tienda automáticamente
  useEffect(() => {
    if (usuario && (vistaActual === 'login' || vistaActual === 'registro')) {
      setVistaActual('tienda');
    }
  }, [usuario, vistaActual]);

  return (
    <Layout setVistaActual={setVistaActual}>
      
      {cargando ? (
        <div style={{ textAlign: 'center', margin: '3rem', fontSize: '1.5rem', color: '#ff6b81', fontWeight: 'bold' }}>
          <div className="spinner"></div> 
          Cargando las delicias de Mundo Dulcero...
        </div>
      ) : (
        <>
          {/* PANTALLA 1: El Login */}
          {vistaActual === 'login' && !usuario && (
            <div style={{ marginTop: '3rem' }}>
              <Login />
            </div>
          )}

          {/* PANTALLA 2: El Registro */}
          {vistaActual === 'registro' && !usuario && (
            <div style={{ marginTop: '3rem' }}>
              <Registro />
            </div>
          )}

          {/* PANTALLA: Nosotros */}
          {vistaActual === 'nosotros' && (
           <Nosotros />
          )}

          {/* PANTALLA: Contacto */}
          {vistaActual === 'contacto' && (
           <Contacto />
          )}

          {/* PANTALLA 3: El carrito */}
          {vistaActual === 'carrito' && <Carrito />}
          
          {/* PANTALLA 4: Panel de Admin */}
          {vistaActual === 'admin' && usuario?.email === 'admin@mundodulcero.com' && (
            <AdminPanel productos={productos} actualizarCatalogo={obtenerProductos} />
          )}

          {/* PANTALLA 5: La Tienda */}
          {vistaActual === 'tienda' && (
            <>
              {/* --- NUEVO BANNER DE BIENVENIDA (Reemplaza al h1) --- */}
              <div className="contenedor-banner">
                <img 
                  src={bannerDulces} 
                  alt="Explora nuestras delicias" 
                  className="imagen-banner" 
                />
              </div>

              <div className="grilla-productos">
                {productos.map((producto) => (
                  <TarjetaProducto 
                    key={producto.id}
                    id={producto.id}
                    nombre={producto.nombre}
                    precio={producto.precio}
                    imagen={producto.imagen}
                    detalle={producto.detalle}
                    categoria={producto.categoria}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </Layout>
  );
}

export default App;