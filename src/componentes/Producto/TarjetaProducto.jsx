import { useState } from 'react';
import { useCarrito } from '../../context/CarritoContext';
// Importamos el CSS Module
import classes from './TarjetaProducto.module.css'; 

export function TarjetaProducto({ id, nombre, precio, imagen, detalle, categoria }) {
  const { agregarAlCarrito } = useCarrito();
  const [mostrarDetalle, setMostrarDetalle] = useState(false);
  
  // --- NUEVO ESTADO PARA EL BOTÓN DE AGREGAR ---
  const [agregado, setAgregado] = useState(false);

  const manejarAgregar = () => {
    agregarAlCarrito({ id, nombre, precio, imagen });
    
    // Cambiamos el estado a true para que diga "¡Agregado!"
    setAgregado(true);
    
    // Después de 2 segundos, lo devolvemos a la normalidad
    setTimeout(() => {
      setAgregado(false);
    }, 2000);
  };

  return (
    <div className={classes.tarjeta}>
      {/* Si tu clase original tenía guion, cámbiala a classes['tarjeta-imagen'] */}
      <img src={imagen} alt={nombre} className={classes.tarjetaImagen} />
      
      <div className={classes.tarjetaInfo}>
        <h3>{nombre}</h3>
        <p className={classes.precio}>${precio}</p>

        {/* Contenedor de botones limpios */}
        <div className={classes.accionesTarjeta}>
          
          {/* --- BOTÓN DE AGREGAR ACTUALIZADO --- */}
          <button 
            className={`${classes.btnAgregar} ${classes.btnMitad} ${agregado ? classes.btnAgregado : ''}`} 
            onClick={manejarAgregar}
            disabled={agregado} /* Evita el doble clic mientras está en verde */
          >
            {agregado ? '¡Agregado!' : 'Agregar'}
          </button>
          
          <button 
            /* Combinamos las clases y agregamos "activo" solo si mostrarDetalle es true */
            className={`${classes.btnDetalle} ${classes.btnMitad} ${mostrarDetalle ? classes.activo : ''}`}
            onClick={() => setMostrarDetalle(!mostrarDetalle)}
          >
            {mostrarDetalle ? 'Ocultar' : 'Detalle'}
          </button>
        </div>

        {/* Caja de detalles limpia */}
        {mostrarDetalle && (
          <div className={classes.cajaDetalle}>
            <p className={classes.textoDetalle}>{detalle}</p>
            <span className={classes.categoriaDetalle}>
              Categoría: {categoria}
            </span>
          </div>
        )}
        
      </div>
    </div>
  );
}