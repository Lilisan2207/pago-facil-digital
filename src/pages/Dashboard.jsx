import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  // Función para leer en voz alta (Accesibilidad)
  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'es-ES';
    speech.rate = 0.9;
    window.speechSynthesis.speak(speech);
  };

 const handleOptionClick = (label) => {
  // 1. Leer en voz alta
  speak(label);

  // 2. Lógica de navegación específica
  if (label === 'Hacer un Pago') {
    navigate('/pago');
  } else if (label === 'Historial de Pagos') {
    navigate('/historial');
  } else if (label === 'Ayuda') {
    alert('Funcionalidad de Ayuda en desarrollo (Próximo Sprint)');
  }
};
  

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 font-sans">
      
      {/* Título Principal */}
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-12 text-center">
        Pago Fácil Digital
      </h1>
      
      {/* Contenedor de Botones */}
      <div className="flex flex-col gap-8 w-full max-w-md">

        {/* ICONO DE CONFIRMACION DE FACTURA */}
        <button
          onClick={() => navigate('/verificar-factura')}
          className="w-full max-w-md h-20 bg-white border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center space-x-4 hover:bg-gray-50 hover:border-blue-400 transition-all shadow-sm"
        >
          <div className="bg-blue-100 p-2 rounded-full">
            <Search size={24} color="#2563eb" />
          </div>
          <div className="text-left">
            <span className="block text-lg font-bold text-gray-700">Verificar Factura</span>
            <span className="text-xs text-gray-500">Consulte el estado de su cuenta</span>
          </div>
        </button>

        {/* Opción 1: Hacer un Pago (Verde) */}
        <button
          onClick={() => handleOptionClick('Hacer un Pago')}
          className="bg-green-500 hover:bg-green-600 active:scale-95 transition-all duration-200 
                     w-full h-40 rounded-2xl shadow-lg flex flex-col items-center justify-center 
                     border-b-4 border-green-700 focus:outline-none focus:ring-4 focus:ring-green-300"
          aria-label="Botón para realizar un pago de servicios"
        >
          <span className="text-6xl mb-2">💰</span>
          <span className="text-3xl font-bold text-white">Hacer un Pago</span>
        </button>

        {/* Opción 2: Historial (Azul) */}
        <button
          onClick={() => handleOptionClick('Historial de Pagos')}
          className="bg-blue-500 hover:bg-blue-600 active:scale-95 transition-all duration-200 
                     w-full h-40 rounded-2xl shadow-lg flex flex-col items-center justify-center 
                     border-b-4 border-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
          aria-label="Botón para ver el historial de pagos realizados"
        >
          <span className="text-6xl mb-2">🕒</span>
          <span className="text-3xl font-bold text-white">Historial</span>
        </button>

        {/* Opción 3: Ayuda (Amarillo) */}
        <button
          onClick={() => handleOptionClick('Ayuda')}
          className="bg-yellow-500 hover:bg-yellow-600 active:scale-95 transition-all duration-200 
                     w-full h-40 rounded-2xl shadow-lg flex flex-col items-center justify-center 
                     border-b-4 border-yellow-700 focus:outline-none focus:ring-4 focus:ring-yellow-300"
          aria-label="Botón para obtener ayuda y soporte"
        >
          <span className="text-6xl mb-2">❓</span>
          <span className="text-3xl font-bold text-white">Ayuda</span>
        </button>
      </div>

      {/* Botón Cerrar Sesión */}
      <button
        onClick={() => navigate('/')}
        className="mt-12 flex items-center gap-2 text-gray-500 hover:text-gray-700 
                   bg-white px-6 py-3 rounded-full shadow-md border border-gray-200 
                   hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
        aria-label="Cerrar sesión y volver al inicio"
      >
        <span className="text-xl">🔒</span>
        <span className="text-lg font-semibold">Cerrar Sesión</span>
      </button>
    </div>
  );
}