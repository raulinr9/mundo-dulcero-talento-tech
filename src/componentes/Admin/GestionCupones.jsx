import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import classes from './GestionCupones.module.css';

export function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [descuento, setDescuento] = useState('');

  const obtenerCupones = async () => {
    const cuponesRef = collection(db, 'cupones');
    const snapshot = await getDocs(cuponesRef);
    const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setCupones(lista);
  };

  useEffect(() => {
    obtenerCupones();
  }, []);

  const crearCupon = async (e) => {
    e.preventDefault();
    if (!codigo || !descuento) return;

    try {
      await addDoc(collection(db, 'cupones'), {
        codigo: codigo.toUpperCase(), // Lo guardamos siempre en mayúsculas
        descuento: Number(descuento)
      });
      setCodigo('');
      setDescuento('');
      obtenerCupones(); // Recargamos la lista
    } catch (error) {
      console.error("Error al crear cupón:", error);
    }
  };

  const eliminarCupon = async (id) => {
    try {
      await deleteDoc(doc(db, 'cupones', id));
      obtenerCupones();
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <div className={classes.contenedor}>
      <h2 className={classes.titulo}>Administración de Cupones</h2>
      
      <form onSubmit={crearCupon} className={classes.formulario}>
        <input 
          type="text" 
          placeholder="Código (ej. DULCE20)" 
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          className={classes.input}
        />
        <input 
          type="number" 
          placeholder="% Descuento" 
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          className={classes.input}
          min="1"
          max="100"
        />
        <button type="submit" className={classes.btnCrear}>Crear Cupón</button>
      </form>

      <div className={classes.lista}>
        <h3 className={classes.subtitulo}>Listado de Cupones</h3>
        {cupones.length === 0 ? <p>No hay cupones activos.</p> : null}
        
        {cupones.map((cupon) => (
          <div key={cupon.id} className={classes.itemCupon}>
            <div>
              <p><strong>Código:</strong> {cupon.codigo}</p>
              <p><strong>Descuento:</strong> {cupon.descuento}%</p>
            </div>
            <button 
              onClick={() => eliminarCupon(cupon.id)} 
              className={classes.btnEliminar}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}