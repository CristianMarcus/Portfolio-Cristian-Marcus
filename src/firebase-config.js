// src/firebase-config.js

// Importa las funciones que necesitas de los SDKs de Firebase.
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Tu configuración de Firebase, ahora usando variables de entorno.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Inicializa Firebase con tu configuración.
const app = initializeApp(firebaseConfig);

// Si quieres usar Analytics, también lo inicializas aquí.
const analytics = getAnalytics(app);

// Exporta la app para que otros componentes puedan acceder a ella.
export { app, analytics };
