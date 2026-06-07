import React from 'react'

/**
 * Componente de Botón Accesible - Pago Fácil Digital
 * Cumple con WCAG 2.1 Nivel AA para adultos mayores
 */
export default function Button({ 
  children,           // Texto o contenido del botón
  onClick,            // Función que se ejecuta al hacer clic
  type = 'button',    // Tipo: 'button', 'submit', o 'reset'
  variant = 'primary', // Variante: 'primary', 'secondary', 'danger'
  disabled = false,   // Si está deshabilitado
  loading = false,    // Si está en estado de carga
  fullWidth = false,  // Si ocupa todo el ancho
  ariaLabel,          // Etiqueta para lectores de pantalla
  className = ''      // Clases CSS adicionales
}) {
  // Estilos base del botón (accesibilidad WCAG 2.1 AA)
  const baseStyles = `
    min-h-[44px]           /* Altura mínima 44px para fácil clic */
    px-6 py-3              /* Padding cómodo */
    rounded-lg             /* Bordes redondeados */
    font-semibold          /* Texto en negrita para legibilidad */
    text-base              /* Tamaño de fuente 18px (configurado en tailwind.config.js) */
    focus:outline-none     /* Quitamos outline por defecto */
    focus:ring-2           /* Anillo de foco de 2px */
    focus:ring-offset-2    /* Separación del anillo */
    transition-colors      /* Transición suave de colores */
    duration-200           /* Duración de 200ms */
    disabled:opacity-50    /* Opacidad reducida cuando está deshabilitado */
    disabled:cursor-not-allowed  /* Cursor de no permitido */
  `

  // Variantes de color (alto contraste)
  const variants = {
    primary: `
      bg-primary-600       /* Azul principal de la marca */
      text-white           /* Texto blanco para máximo contraste */
      hover:bg-primary-700 /* Azul más oscuro al pasar el mouse */
      focus:ring-primary-500  /* Anillo de foco azul */
    `,
    secondary: `
      bg-gray-200          /* Gris claro para acciones secundarias */
      text-gray-800        /* Texto oscuro para contraste */
      hover:bg-gray-300    /* Gris más oscuro al hover */
      focus:ring-gray-500  /* Anillo de foco gris */
    `,
    danger: `
      bg-red-600           /* Rojo para acciones destructivas */
      text-white           /* Texto blanco para contraste */
      hover:bg-red-700     /* Rojo más oscuro al hover */
      focus:ring-red-500   /* Anillo de foco rojo */
    `
  }

  // Clase para botón de ancho completo
  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading ? 'true' : 'false'}
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${widthClass} 
        ${className}
      `.trim()}
    >
      {/* Indicador de carga (spinner simple) */}
      {loading ? (
        <span className="flex items-center justify-center space-x-2">
          <svg 
            className="animate-spin h-5 w-5 text-current" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            />
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span>{children}</span>
        </span>
      ) : (
        children
      )}
    </button>
  )
}