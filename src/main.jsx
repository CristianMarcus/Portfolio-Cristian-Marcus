import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // <--- ¡Esto es clave!
// Importa el archivo de configuración de Firebase.
// Al importarlo aquí, te aseguras de que Firebase se inicialice
// antes de que se renderice cualquier componente.
import './firebase-config.js';



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
