import React, { forwardRef } from 'react'

/**
 * Componente de Input Accesible - Pago Fácil Digital
 * Cumple con WCAG 2.1 Nivel AA para adultos mayores
 * 
 * Características:
 * - Tamaño mínimo 44px para fácil interacción
 * - Texto base 18px según feedback de usuarios
 * - Alto contraste para baja visión
 * - ARIA labels para lectores de pantalla
 * - Mensajes de error claros y visibles
 * - Foco visible para navegación por teclado
 */
const Input = forwardRef(function Input({
  label,              // Etiqueta visible del campo
  type = 'text',      // Tipo de input: text, email, password, tel, etc.
  value,              // Valor del campo (controlado)
  onChange,           // Función que se ejecuta al cambiar el valor
  error,              // Mensaje de error (si existe)
  required = false,   // Si el campo es obligatorio
  placeholder,        // Texto de ejemplo
  ariaLabel,          // Etiqueta para lectores de pantalla
  disabled = false,   // Si el campo está deshabilitado
  helperText,         // Texto de ayuda adicional
  className = ''      // Clases CSS adicionales
}, ref) {
  
  // ID único para asociar label, input y mensajes de error
  const inputId = `input-${label?.toLowerCase().replace(/\s+/g, '-') || 'field'}`
  
  return (
    <div className={`mb-6 ${className}`}>
      {/* Label del campo */}
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-base font-semibold mb-2 text-gray-700"
        >
          {label}
          {required && (
            <span className="text-red-600 ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      
      {/* Campo de input */}
      <input
        ref={ref}
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        placeholder={placeholder}
        aria-label={ariaLabel || label}
        aria-required={required ? 'true' : 'false'}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-help` : undefined}
        className={`
          w-full
          min-h-[44px]        /* Altura mínima 44px para accesibilidad */
          px-4 py-3           /* Padding cómodo para tocar/clic */
          border-2            /* Borde visible de 2px */
          rounded-lg          /* Bordes redondeados */
          text-base           /* Tamaño de fuente 18px (configurado en tailwind.config.js) */
          placeholder-gray-400 /* Placeholder con buen contraste */
          focus:outline-none  /* Quitamos outline por defecto */
          focus:ring-2        /* Anillo de foco de 2px */
          focus:ring-offset-2 /* Separación del anillo */
          transition-colors   /* Transición suave de colores */
          duration-200        /* Duración de 200ms */
          disabled:bg-gray-100 /* Fondo gris cuando está deshabilitado */
          disabled:cursor-not-allowed /* Cursor de no permitido */
          ${error 
            ? 'border-red-600 focus:ring-red-500'  /* Borde rojo si hay error */
            : 'border-gray-300 focus:ring-primary-500' /* Borde gris normal */
          }
        `.trim()}
      />
      
      {/* Texto de ayuda (solo si no hay error) */}
      {helperText && !error && (
        <p 
          id={`${inputId}-help`}
          className="mt-2 text-sm text-gray-600"
        >
          {helperText}
        </p>
      )}
      
      {/* Mensaje de error (solo si hay error) */}
      {error && (
        <div 
          className="mt-2 flex items-start space-x-2"
          role="alert"
          aria-live="polite"
        >
          {/* Icono de advertencia */}
          <svg 
            className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path 
              fillRule="evenodd" 
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" 
              clipRule="evenodd"
            />
          </svg>
          {/* Texto del error */}
          <p 
            id={`${inputId}-error`}
            className="text-sm text-red-600 font-medium"
          >
            {error}
          </p>
        </div>
      )}
    </div>
  )
})

export default Input