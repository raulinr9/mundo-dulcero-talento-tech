import { useState } from 'react';
import { db } from '../../config/firebase';
import { collection, addDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import classes from './AdminPanel.module.css';
import { GestionCupones } from './GestionCupones';

export function AdminPanel({ productos, actualizarCatalogo }) {
  // Estado para el formulario controlado
  const [form, setForm] = useState({ nombre: '', precio: '', imagen: '', detalle: '', categoria: 'torta' });
  const [idEditando, setIdEditando] = useState(null);
  const [errorValidacion, setErrorValidacion] = useState('');

  // Estados para el Modal de Confirmación de eliminación
  const [modalEliminar, setModalEliminar] = useState({ abierto: false, id: null, nombre: '' });

  // Manejar los cambios de los inputs
  const manejarCambio = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📝 VALIDACIONES Y ENVÍO (Create & Update)
  const guardarProducto = async (e) => {
    e.preventDefault();
    setErrorValidacion('');

    // Validaciones obligatorias del requerimiento
    if (!form.nombre.trim() || form.nombre.length < 3) {
      setErrorValidacion('El nombre del dulce debe tener al menos 3 caracteres.');
      return;
    }
    if (!form.precio || Number(form.precio) <= 0) {
      setErrorValidacion('El precio debe ser un número mayor a 0.');
      return;
    }
    if (!form.imagen.trim()) {
      setErrorValidacion('Debes ingresar la URL de la imagen.');
      return;
    }

    try {
      const dataProducto = {
        nombre: form.nombre,
        precio: Number(form.precio),
        imagen: form.imagen,
        detalle: form.detalle,
        categoria: form.categoria
      };

      if (idEditando) {
        // OPERACIÓN: UPDATE (Editar)
        const productoRef = doc(db, 'productos', idEditando);
        await updateDoc(productoRef, dataProducto);
        setIdEditando(null);
      } else {
        // OPERACIÓN: CREATE (Agregar)
        const productosRef = collection(db, 'productos');
        await addDoc(productosRef, dataProducto);
      }

      // Limpiar formulario y refrescar pantalla principal
      setForm({ nombre: '', precio: '', imagen: '', detalle: '', categoria: 'torta' });
      actualizarCatalogo();
    } catch (error) {
      console.error("Error al guardar en Firestore:", error);
    }
  };

  // 🛠️ PREPARAR EDICIÓN (Cargar datos al formulario)
  const prepararEdicion = (prod) => {
    setIdEditando(prod.id);
    setForm({
      nombre: prod.nombre,
      precio: prod.precio,
      imagen: prod.imagen,
      detalle: prod.detalle || '',
      categoria: prod.categoria || 'torta'
    });
  };

  // 🗑️ OPERACIÓN: DELETE (Eliminar definitivamente tras confirmación)
  const ejecutarEliminacion = async () => {
    try {
      const productoRef = doc(db, 'productos', modalEliminar.id);
      await deleteDoc(productoRef);
      setModalEliminar({ abierto: false, id: null, nombre: '' });
      actualizarCatalogo(); // Refresca los datos
    } catch (error) {
      console.error("Error al eliminar documento:", error);
    }
  };

  return (
    <div className={classes.adminContenedor}>
      <h1>Panel de Control - Mundo Dulcero</h1>

      {/* FORMULARIO CONTROLADO */}
      <form onSubmit={guardarProducto} className={classes.formulario}>
        <h3>{idEditando ? '✏️ Editar Dulce' : '✨ Agregar Nuevo Dulce'}</h3>
        
        {errorValidacion && <p className={classes.error}>{errorValidacion}</p>}

        <input type="text" name="nombre" placeholder="Nombre del dulce" value={form.nombre} onChange={manejarCambio} />
        <input type="number" name="precio" placeholder="Precio ($)" value={form.precio} onChange={manejarCambio} />
        <input type="text" name="imagen" placeholder="URL de la imagen (Postimages)" value={form.imagen} onChange={manejarCambio} />
        <textarea name="detalle" placeholder="Descripción o detalles del dulce" value={form.detalle} onChange={manejarCambio}></textarea>
        
        <select name="categoria" value={form.categoria} onChange={manejarCambio}>
          <option value="torta">Torta</option>
          <option value="postre">Postre</option>
        </select>

        <button type="submit" className={classes.btnGuardar}>
          {idEditando ? 'Guardar Cambios' : 'Agregar al Catálogo'}
        </button>
        {idEditando && (
          <button type="button" className={classes.btnCancelar} onClick={() => { setIdEditando(null); setForm({ nombre: '', precio: '', imagen: '', detalle: '', categoria: 'torta' }); }}>
            Cancelar Edición
          </button>
        )}
      </form>

      {/* TABLA / LISTADO DE PRODUCTOS (READ, UPDATE & DELETE ACTIONS) */}
      <div className={classes.tablaContenedor}>
        <h3>Inventario Actual ({productos.length} productos)</h3>
        <table className={classes.tabla}>
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod) => (
              <tr key={prod.id}>
                <td><img src={prod.imagen} alt={prod.nombre} className={classes.miniImagen} /></td>
                <td><strong>{prod.nombre}</strong></td>
                <td>${prod.precio}</td>
                <td><span className={classes.tag}>{prod.categoria}</span></td>
                <td>
                  <button className={classes.btnEditar} onClick={() => prepararEdicion(prod)}>Editar</button>
                  <button className={classes.btnEliminar} onClick={() => setModalEliminar({ abierto: true, id: prod.id, nombre: prod.nombre })}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🛡️ MODAL DE CONFIRMACIÓN DE ELIMINACIÓN */}
      {modalEliminar.abierto && (
        <div className={classes.modalOverlay}>
          <div className={classes.modal}>
            <h3>⚠️ ¿Confirmar eliminación?</h3>
            <p>¿Estás seguro de que deseas eliminar <strong>{modalEliminar.nombre}</strong> de la base de datos? Esta acción no se puede deshacer.</p>
            <div className={classes.modalBotones}>
              <button className={classes.btnConfirmarEliminar} onClick={ejecutarEliminacion}>Sí, Eliminar</button>
              <button className={classes.btnCancelarModal} onClick={() => setModalEliminar({ abierto: false, id: null, nombre: '' })}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {/* --- SECCIÓN PARA GESTIONAR LOS CUPONES --- */}
      <hr style={{ margin: '3rem 0', border: 'none', borderTop: '2px dashed #ffe4e8' }} />
      <GestionCupones />

    </div>
  );
}