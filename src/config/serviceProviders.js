// Configuración de proveedores de servicios con URLs reales
export const serviceProviders = {
  energia: {
    name: 'Energía (Enel)',
    validationUrl: 'https://www.enel.com.co/es.html',
    infoUrl: 'https://www.enel.com.co/',
    phone: '01 8000 91 6060',
    description: 'Valida tu factura de energía eléctrica con Enel'
  },
  agua: {
    name: 'Agua (EAAB)',
    validationUrl: 'https://www.acueducto.com.co/wps/portal/inicio/consulta-factura',
    infoUrl: 'https://www.acueducto.com.co/',
    phone: '*601',
    description: 'Consulta tu factura de agua con la Empresa de Acueducto de Bogotá'
  },
  internet: {
    name: 'Internet',
    providers: [
      {
        name: 'Claro Internet',
        url: 'https://www.claro.com.co/internet/fijo/'
      },
      {
        name: 'Movistar Internet',
        url: 'https://www.movistar.com.co/personas/internet-hogar'
      },
      {
        name: 'ETB Internet',
        url: 'https://etb.com/pagos/'
      }
    ],
    validationUrl: 'https://www.claro.com.co/internet/fijo/',
    infoUrl: 'https://www.claro.com.co/',
    phone: '*611',
    description: 'Valida tu factura de internet según tu proveedor'
  },
  dtv: {
    name: 'DTV (Televisión)',
    providers: [
      {
        name: 'Claro TV',
        url: 'https://directv.paymentez.com/#no-back-button'
      },
      {
        name: 'Movistar TV',
        url: 'https://www.movistar.com.co/personas/tv'
      }
    ],
    validationUrl: 'https://directv.paymentez.com/#no-back-button',
    infoUrl: 'https://www.claro.com.co/',
    phone: '*611',
    description: 'Consulta tu factura de televisión por suscripción'
  },
  claro: {
    name: 'Claro (Móvil/Fijo)',
    validationUrl: 'https://portalpagos.claro.com.co/index.php?view=vistas/personal/claro/newclaro/inicio.php&id_objeto=20003#no-back-button',
    infoUrl: 'https://www.claro.com.co/',
    phone: '*611',
    description: 'Valida tu factura de servicios Claro (móvil, fijo, internet, TV)'
  },
  movistar: {
    name: 'Movistar',
    validationUrl: 'https://www.movistar.com.co/',
    infoUrl: 'https://www.movistar.com.co/',
    phone: '*611',
    description: 'Consulta tu factura de servicios Movistar'
  },
  sanitas: {
    name: 'Sanitas Premium',
    validationUrl: 'https://www.sanitas.com.co/wps/portal/colombia/sanitas',
    infoUrl: 'https://www.sanitas.com.co/',
    phone: '601 742 8000',
    description: 'Valida tu factura de salud Sanitas Premium'
  },
  etb: {
    name: 'ETB',
    validationUrl: 'https://etb.com/pagos/',
    infoUrl: 'https://www.etb.com.co/',
    phone: '*123',
    description: 'Consulta tu factura de servicios ETB (teléfono, internet)'
  }
};

// Función para obtener el proveedor por ID
export const getServiceProvider = (serviceId) => {
  return serviceProviders[serviceId] || null;
};

// Función para abrir URL de validación
export const openValidationUrl = (serviceId) => {
  const provider = getServiceProvider(serviceId);
  if (provider && provider.validationUrl) {
    window.open(provider.validationUrl, '_blank');
  }
};