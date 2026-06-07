// Importar las funciones de Firebase que necesitamos
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions' // <--- NUEVO

// Configuración de Firebase
const firebaseConfig = { 
  apiKey : "AIzaSyASfWfyHGE9IS2ZBAtAmA7a7aR1Zy2EeW8" , 
  authDomain : "pago-facil-88.firebaseapp.com" , 
  projectId : "pago-facil-88" , 
  storageBucket : "pago-facil-88.firebasestorage.app" , 
  messagingSenderId : "169027234380" , 
  appId : "1:169027234380:web:099231de6031e0791da2e9" , 
  measurementId : "G-6TPCFGFD3R" 
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig)

// Exportar los servicios
export const auth = getAuth(app)
export const db = getFirestore(app)

// Configurar Functions (con soporte para Emulador Local)
export const functions = getFunctions(app);

// Conectar al emulador SOLO si estamos en localhost
if (window.location.hostname === "localhost") {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  console.log("🔧 Conectado al Emulador de Functions Local");
}

export default app