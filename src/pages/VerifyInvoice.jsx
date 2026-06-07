import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ExternalLink, Phone, Info, Zap, Droplet, 
  Wifi, Tv, Smartphone, HeartPulse, Globe
} from 'lucide-react';
import { serviceProviders, getServiceProvider } from '../config/serviceProviders';

export default function VerifyInvoice() {
  const navigate = useNavigate();

  // Lista de servicios con iconos
  const services = [
    { id: 'energia', name: 'Energía (Enel)', icon: <Zap size={40} color="white" />, color: 'bg-yellow-500' },
    { id: 'agua', name: 'Agua', icon: <Droplet size={40} color="white" />, color: 'bg-blue-500' },
    { id: 'internet', name: 'Internet', icon: <Wifi size={40} color="white" />, color: 'bg-purple-500' },
    { id: 'dtv', name: 'DTV', icon: <Tv size={40} color="white" />, color: 'bg-red-500' },
    { id: 'claro', name: 'Claro', icon: <Smartphone size={40} color="white" />, color: 'bg-red-600' },
    { id: 'movistar', name: 'Movistar', icon: <Phone size={40} color="white" />, color: 'bg-blue-700' },
    { id: 'sanitas', name: 'Sanitas Premium', icon: <HeartPulse size={40} color="white" />, color: 'bg-green-500' },
    { id: 'etb', name: 'ETB', icon: <Globe size={40} color="white" />, color: 'bg-teal-500' },
  ];

  const openProviderPortal = (serviceId) => {
    const provider = getServiceProvider(serviceId);
    if (provider && provider.validationUrl) {
      window.open(provider.validationUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm flex items-center sticky top-0 z-10">
        <button 
          onClick={() => navigate('/dashboard')} 
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <ArrowLeft size={32} color="#374151" />
        </button>
        <div className="ml-4 flex-1">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">
            Validar Factura
          </h1>
          <p className="text-sm text-gray-600">
            Selecciona tu servicio para validar directamente
          </p>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex-1 flex flex-col items-center p-6 overflow-y-auto">
        <div className="w-full max-w-2xl space-y-6">
          
          {/* Instrucciones */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
            <Info size={32} color="#2563eb" className="mx-auto mb-3" />
            <h2 className="text-xl font-bold text-blue-900 mb-2">
              Validación Directa con tu Proveedor
            </h2>
            <p className="text-blue-800">
              Selecciona el servicio y serás redirigido al portal oficial del proveedor 
              para validar tu factura de forma segura.
            </p>
          </div>

          {/* Lista de Servicios */}
          <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
            <h3 className="text-xl font-bold text-gray-800 text-center mb-4">
              Selecciona tu Servicio
            </h3>

            <div className="grid gap-4">
              {services.map((service) => {
                const provider = getServiceProvider(service.id);
                return (
                  <div 
                    key={service.id}
                    className="border-2 border-gray-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1">
                        <div className={`${service.color} p-3 rounded-xl`}>
                          {service.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-gray-800">
                            {service.name}
                          </h4>
                          {provider && (
                            <div className="text-sm text-gray-600 mt-1">
                              <div className="flex items-center space-x-1">
                                <Phone size={14} />
                                <span>{provider.phone}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <button
                        onClick={() => openProviderPortal(service.id)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center space-x-2 shadow-md hover:shadow-lg"
                      >
                        <ExternalLink size={20} />
                        <span>Validar</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Información adicional */}
          <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6">
            <h3 className="font-bold text-gray-800 mb-3 text-center">
              ¿Por qué validar directamente?
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Acceso directo a la información oficial de tu factura</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Validación en tiempo real con el proveedor</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Seguridad garantizada por el portal oficial</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-green-600 font-bold">✓</span>
                <span>Puedes consultar detalles, fechas de vencimiento y más</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}