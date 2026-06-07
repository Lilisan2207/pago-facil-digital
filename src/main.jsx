import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom' // <--- 1. AGREGAR ESTO

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* <--- 2. ABRIR ETIQUETA AQUÍ */}
      <App />
    </BrowserRouter> {/* <--- 3. CERRAR ETIQUETA AQUÍ */}
  </StrictMode>,
)