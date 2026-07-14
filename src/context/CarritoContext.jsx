import { createContext, useContext, useState } from 'react';

// 1. Inicializamos el contexto
const CarritoContext = createContext();

// 2. Creamos el Proveedor (Provider) que envolverá la app
export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  // Función para agregar un producto al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((prevCarrito) => {
      // Verificamos si el dulce ya estaba en el carrito
      const existe = prevCarrito.find((item) => item.id === producto.id);
      
      if (existe) {
        // Si ya existe, mapeamos el carrito y le sumamos 1 a la cantidad de ese ítem
        return prevCarrito.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      // Si es un producto nuevo, lo agregamos al arreglo con cantidad inicial de 1
      return [...prevCarrito, { ...producto, cantidad: 1 }];
    });
  };

  // --- NUEVAS FUNCIONES PARA LOS BOTONES + Y - ---

  // Función para restar 1 unidad
  const restarCantidad = (id) => {
    setCarrito((prevCarrito) => 
      prevCarrito.map((item) => {
        // Si es el producto y tiene más de 1, le restamos. Si tiene 1, lo dejamos igual.
        if (item.id === id && item.cantidad > 1) {
          return { ...item, cantidad: item.cantidad - 1 };
        }
        return item;
      })
    );
  };

  // Función para sumar 1 unidad
  const sumarCantidad = (id) => {
    setCarrito((prevCarrito) => 
      prevCarrito.map((item) => 
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  // -----------------------------------------------

  // Función para eliminar un producto completo por su ID
  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  // Función para vaciar por completo el carrito
  const vaciarCarrito = () => {
    setCarrito([]);
  };

  // Cálculos automáticos útiles para el Header o la vista del carrito
  const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const precioTotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return (
    <CarritoContext.Provider value={{ 
      carrito, 
      agregarAlCarrito, 
      eliminarDelCarrito, 
      vaciarCarrito, 
      totalCantidad, 
      precioTotal,
      sumarCantidad, // <-- ¡Agregado al provider!
      restarCantidad // <-- ¡Agregado al provider!
    }}>
      {children}
    </CarritoContext.Provider>
  );
}

// 3. Creamos un Hook personalizado para usar el carrito de forma más simple
export function useCarrito() {
  return useContext(CarritoContext);
}