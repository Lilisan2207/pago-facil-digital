import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, Smartphone, CreditCard, CheckCircle, 
  UserPlus, LogIn, Heart
} from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Shield size={48} color="#2563eb" />,
      title: 'Seguro y Confiable',
      description: 'Tus pagos están protegidos con la tecnología de Stripe'
    },
    {
      icon: <Smartphone size={48} color="#10b981" />,
      title: 'Fácil de Usar',
      description: 'Diseñado especialmente para adultos mayores'
    },
    {
      icon: <CreditCard size={48} color="#f59e0b" />,
      title: 'Todos tus Servicios',
      description: 'Paga energía, agua, internet, celular y más'
    },
    {
      icon: <CheckCircle size={48} color="#8b5cf6" />,
      title: 'Valida tus Facturas',
      description: 'Verifica el estado de tu factura antes de pagar'
    }
  ];

  const steps = [
    {
      number: '1',
      title: 'Regístrate',
      description: 'Crea tu cuenta en menos de 2 minutos'
    },
    {
      number: '2',
      title: 'Selecciona un Servicio',
      description: 'Elige entre energía, agua, internet, celular, etc.'
    },
    {
      number: '3',
      title: 'Ingresa tu Referencia',
      description: 'Escribe el número de tu factura'
    },
    {
      number: '4',
      title: 'Paga con Tarjeta',
      description: 'Realiza el pago de forma segura'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      
      {/* Header con logo */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-3 rounded-xl">
              <CreditCard size={32} color="white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Pago Fácil Digital</h1>
              <p className="text-sm text-gray-600">Pagos simples para todos</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2 text-blue-600 font-semibold hover:bg-blue-50 rounded-lg transition-colors"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => navigate('/registro')}
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Registrarse
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl">
          <div className="inline-block bg-green-100 p-4 rounded-full mb-6">
            <Heart size={48} color="#10b981" />
          </div>
          
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Paga tus servicios sin complicaciones
          </h2>
          
          <p className="text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Una aplicación diseñada especialmente para adultos mayores. 
            Paga energía, agua, internet, celular y más desde tu celular, 
            de forma <strong>segura</strong> y <strong>sencilla</strong>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button
              onClick={() => navigate('/registro')}
              className="px-8 py-4 bg-blue-600 text-white text-xl font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
            >
              <UserPlus size={28} />
              <span>Crear mi cuenta gratis</span>
            </button>
            
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-4 bg-white text-blue-600 text-xl font-bold rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center space-x-3"
            >
              <LogIn size={28} />
              <span>Ya tengo cuenta</span>
            </button>
          </div>
        </div>
      </div>

      {/* Características */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">
          ¿Por qué usar Pago Fácil Digital?
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="inline-block bg-gray-50 p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Cómo funciona - CORREGIDO */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-center text-gray-800 mb-16">
            ¿Cómo funciona?
          </h3>
          
          {/* Desktop: 4 pasos en una fila con flechas */}
          <div className="hidden lg:flex justify-center items-center gap-2">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                {/* Paso */}
                <div className="flex flex-col items-center min-w-[200px]">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
                    {step.number}
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 text-center mb-2">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 text-center text-sm max-w-[180px]">
                    {step.description}
                  </p>
                </div>
                
                {/* Flecha (excepto después del último paso) */}
                {index < steps.length - 1 && (
                  <div className="flex items-center justify-center px-2">
                    <svg width="50" height="30" viewBox="0 0 50 30" fill="none">
                      <path 
                        d="M0 15 H42 M42 15 L34 7 M42 15 L34 23" 
                        stroke="#2563eb" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Mobile/Tablet: Pasos en grid 2x2 */}
          <div className="lg:hidden grid grid-cols-2 gap-8 max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
                  {step.number}
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  {step.title}
                </h4>
                <p className="text-gray-600 text-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Servicios disponibles */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Servicios que puedes pagar
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Energía', color: 'bg-yellow-500' },
            { name: 'Agua', color: 'bg-blue-500' },
            { name: 'Internet', color: 'bg-purple-500' },
            { name: 'DTV', color: 'bg-red-500' },
            { name: 'Claro', color: 'bg-red-600' },
            { name: 'Movistar', color: 'bg-blue-700' },
            { name: 'Sanitas', color: 'bg-green-500' },
            { name: 'ETB', color: 'bg-teal-500' }
          ].map((service, index) => (
            <div 
              key={index}
              className={`${service.color} text-white p-6 rounded-2xl text-center font-bold text-lg shadow-lg hover:shadow-xl transition-shadow`}
            >
              {service.name}
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Final */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h3 className="text-4xl font-bold mb-6">
            ¿Listo para empezar?
          </h3>
          <p className="text-xl mb-8">
            Únete a miles de usuarios que ya pagan sus servicios de forma fácil y segura
          </p>
          
          <button
            onClick={() => navigate('/registro')}
            className="px-10 py-5 bg-white text-blue-600 text-2xl font-bold rounded-xl hover:bg-gray-100 transition-all shadow-2xl hover:shadow-3xl inline-flex items-center space-x-3"
          >
            <UserPlus size={32} />
            <span>Crear mi cuenta ahora</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg mb-2">
            <strong>Pago Fácil Digital</strong> - Pagos simples para todos
          </p>
          <p className="text-gray-400 text-sm">
            © 2024 Pago Fácil Digital. Todos los derechos reservados.
          </p>
        </div>
      </div>

    </div>
  );
}