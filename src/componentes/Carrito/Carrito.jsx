import { useState } from 'react';
import { useCarrito } from '../../context/CarritoContext';
import { useAuth } from '../../context/AuthContext';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../../config/firebase'; // Asegúrate de que la ruta sea correcta
import classes from './Carrito.module.css';

export function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito, precioTotal, sumarCantidad, restarCantidad } = useCarrito();
  const { usuario } = useAuth();

  // --- ESTADOS PARA EL CUPÓN ---
  const [codigoIngresado, setCodigoIngresado] = useState('');
  const [descuentoAplicado, setDescuentoAplicado] = useState(0);
  const [mensajeCupon, setMensajeCupon] = useState({ texto: '', tipo: '' });

  // Calcular el total real con el descuento si lo hay
  const precioFinal = precioTotal - (precioTotal * (descuentoAplicado / 100));

  const validarCupon = async () => {
    if (!codigoIngresado.trim()) return;

    // Buscamos en Firebase si el cupón existe
    const q = query(collection(db, 'cupones'), where('codigo', '==', codigoIngresado.toUpperCase()));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
      // El cupón existe
      const datosCupon = querySnapshot.docs[0].data();
      setDescuentoAplicado(datosCupon.descuento);
      setMensajeCupon({ texto: `¡Éxito! Se aplicó un ${datosCupon.descuento}% de descuento. 🎁`, tipo: 'exito' });
    } else {
      // El cupón no existe
      setDescuentoAplicado(0);
      setMensajeCupon({ texto: 'Cupón no válido o expirado. ❌', tipo: 'error' });
    }
  };

  const confirmarCompraWhatsApp = () => {
    if (!usuario) {
      alert("¡Qué deliciosos postres elegiste! 🍰 Por favor, ve a 'Ingresar' o 'Registro' en la barra superior para poder enviártelos.");
      return;
    }

    const numeroTelefono = "5491126971289"; 
    let mensaje = `¡Hola Mundo Dulcero! 🍰\n`;
    mensaje += `Deseo realizar un pedido con los siguientes datos:\n`;
    mensaje += `*Cliente:* ${usuario.email}\n\n`; 
    mensaje += `*Detalle del pedido:*\n`;

    carrito.forEach((item) => {
      mensaje += `• ${item.cantidad}x ${item.nombre} - $${item.precio * item.cantidad} ($${item.precio} c/u)\n`;
    });

    // --- AGREGAMOS LA INFO DEL DESCUENTO AL WHATSAPP ---
    if (descuentoAplicado > 0) {
      mensaje += `\n*Subtotal:* $${precioTotal}\n`;
      mensaje += `*Descuento Aplicado:* ${descuentoAplicado}% (Código: ${codigoIngresado.toUpperCase()})\n`;
    }
    
    mensaje += `\n*TOTAL A PAGAR: $${precioFinal}*\n\n`;
    mensaje += `¡Muchas gracias! ✨`;

    const mensajeCodificado = encodeURIComponent(mensaje);
    window.open(`https://wa.me/${numeroTelefono}?text=${mensajeCodificado}`, '_blank');
    vaciarCarrito();
  };

  if (carrito.length === 0) {
    return (
      <div className={classes.contenedor}>
        <h2 className={classes.titulo}>Tu Carrito de Compras</h2>
        <div className={classes.carritoVacio}>
          <p>Aún no has agregado ninguna delicia. 🍰</p>
        </div>
      </div>
    );
  }

  return (
    <div className={classes.contenedor}>
      <h2 className={classes.titulo}>Tu Carrito de Compras</h2>
      
      <div className={classes.lista}>
        {carrito.map((producto) => (
          <div key={producto.id} className={classes.item}>
            <div className={classes.infoProducto}>
              <img src={producto.imagen} alt={producto.nombre} className={classes.imagen} />
              
              <div className={classes.detalles}>
                <h4 style={{ margin: '0 0 5px 0' }}>{producto.nombre}</h4>
                <p className={classes.precioUnitario}>${producto.precio} c/u</p>
                
                <div className={classes.selectorCantidad}>
                  <button className={classes.btnCantidad} onClick={() => restarCantidad(producto.id)}>-</button>
                  <span className={classes.textoCantidad}>{producto.cantidad}</span>
                  <button className={classes.btnCantidad} onClick={() => sumarCantidad(producto.id)}>+</button>
                </div>
              </div>
            </div>
            
            <div className={classes.acciones}>
              <span className={classes.precioSubtotal}>${producto.precio * producto.cantidad}</span>
              <button className={classes.btnEliminar} onClick={() => eliminarDelCarrito(producto.id)}>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- SECCIÓN DEL CUPÓN --- */}
      <div className={classes.seccionCupon}>
        <p className={classes.tituloCupon}>¿Tienes un código de descuento?</p>
        <div className={classes.cajaCupon}>
          <input 
            type="text" 
            placeholder="Ingresa tu cupón"
            value={codigoIngresado}
            onChange={(e) => setCodigoIngresado(e.target.value)}
            className={classes.inputCupon}
          />
          <button onClick={validarCupon} className={classes.btnAplicar}>Aplicar</button>
        </div>
        {mensajeCupon.texto && (
          <p className={mensajeCupon.tipo === 'exito' ? classes.mensajeExito : classes.mensajeError}>
            {mensajeCupon.texto}
          </p>
        )}
      </div>

      <div className={classes.resumen}>
        {descuentoAplicado > 0 && (
          <p style={{ color: '#888', textDecoration: 'line-through', margin: '0 0 5px 0' }}>
            Subtotal sin descuento: ${precioTotal}
          </p>
        )}
        <h3 className={classes.total}>Total a pagar: <span style={{ color: '#ff6b81' }}>${precioFinal}</span></h3>
        <button className={classes.btnVaciar} onClick={vaciarCarrito}>Vaciar Carrito</button>
        <button className={classes.btnComprar} onClick={confirmarCompraWhatsApp}>Confirmar Compra</button>
      </div>
    </div>
  );
}