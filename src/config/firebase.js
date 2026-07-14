import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// La configuración real de tu proyecto MundoDulceroWeb
const firebaseConfig = {
  apiKey: "AIzaSyCodHZA2hJWLZ3dNriuRkoB3v_-LrL5joY",
  authDomain: "mundodulceroweb.firebaseapp.com",
  projectId: "mundodulceroweb",
  storageBucket: "mundodulceroweb.firebasestorage.app",
  messagingSenderId: "150557375728",
  appId: "1:150557375728:web:1180b8658c7b0570f35635",
  measurementId: "G-Z1S0ZS0D9Q"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos los servicios que usaremos en la app
export const auth = getAuth(app);
export const db = getFirestore(app);