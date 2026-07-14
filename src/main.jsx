import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
// Importas tus proveedores
import { AuthProvider } from './context/AuthContext'; 
import { CarritoProvider } from './context/CarritoContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CarritoProvider>  {/* <-- El proveedor envuelve a toda la App */}
        <App />
      </CarritoProvider>
    </AuthProvider>
  </React.StrictMode>,
)