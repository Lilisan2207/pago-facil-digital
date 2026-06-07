import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { auth, db } from '../services/firebase';
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

/**
 * Página de Login - Pago Fácil Digital
 * Cumple con WCAG 2.1 Nivel AA para adultos mayores
 * 
 * Características:
 * - Flujo simplificado con código secreto de 4 dígitos
 * - Validación de usuarios autorizados en Firestore
 * - Lenguaje coloquial (sin tecnicismos)
 * - Indicadores visuales de confianza
 * - Alto contraste y texto grande (18px)
 * - Botones de 44px mínimo
 * - Mensajes de error claros y accesibles
 */
export default function Login() {
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  /**
   * Maneja el cambio en el campo PIN
   * Solo permite números y máximo 4 dígitos
   */
  const handlePinChange = (e) => {
    const value = e.target.value.replace(/\D/g, '') // Solo números
    if (value.length <= 4) {
      setPin(value)
      setError('')
    }
  }

  /**
   * Maneja el envío del formulario de login
   * Valida que el usuario esté registrado en Firestore
   */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validación básica de campos
      if (!email || !pin) {
        setError('Por favor, complete todos los campos')
        setLoading(false)
        return
      }

      // Validar que el PIN tenga exactamente 4 dígitos
      if (pin.length !== 4) {
        setError('El código secreto debe tener 4 números')
        setLoading(false)
        return
      }

      // PASO 1: Buscar el usuario en Firestore por email
      const usersQuery = query(
        collection(db, 'users'),
        where('email', '==', email.trim().toLowerCase())
      )
      const querySnapshot = await getDocs(usersQuery)

      // Si no existe en Firestore, rechazar
      if (querySnapshot.empty) {
        setError('Usuario no autorizado. Solo usuarios registrados pueden ingresar.')
        setLoading(false)
        return
      }

      // Obtener los datos del usuario
      const userDoc = querySnapshot.docs[0]
      const userData = userDoc.data()
      const userId = userDoc.id

      // PASO 2: Validar que el PIN coincida
      if (userData.pin !== pin) {
        setError('Código secreto incorrecto. Intente de nuevo.')
        setLoading(false)
        return
      }

      // PASO 3: Verificar que el usuario esté activo
      if (userData.status && userData.status !== 'active') {
        setError('Su cuenta está inactiva. Contacte al administrador.')
        setLoading(false)
        return
      }

      // PASO 4: Guardar sesión en localStorage
      localStorage.setItem('currentUser', JSON.stringify({
        uid: userId,
        email: userData.email,
        name: userData.name,
        cedula: userData.cedula
      }))

      // Redirigir al dashboard
      navigate('/dashboard')

    } catch (err) {
      console.error('Error al iniciar sesión:', err)
      
      if (err.code === 'auth/too-many-requests') {
        setError('Demasiados intentos. Espere unos minutos e intente de nuevo.')
      } else if (err.code === 'auth/network-request-failed') {
        setError('Error de conexión. Verifique su internet.')
      } else {
        setError('Error al iniciar sesión. Intente de nuevo.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      {/* Contenedor principal del login */}
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        
        {/* Encabezado con título y subtítulo */}
        <div className="text-center mb-8">
          {/* Icono de candado - indicador visual de seguridad */}
          <div className="flex justify-center mb-4">
            <div className="bg-primary-100 rounded-full p-3">
              <svg 
                className="w-12 h-12 text-primary-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                />
              </svg>
            </div>
          </div>
          
          {/* Título principal */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Pago Fácil Digital
          </h1>
          
          {/* Subtítulo descriptivo */}
          <p className="text-base text-gray-600">
            Ingrese sus datos para acceder
          </p>
        </div>

        {/* Formulario de login */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Campo de correo electrónico */}
          <Input
            label="Correo Electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            ariaLabel="Ingrese su correo electrónico"
            placeholder="tu@email.com"
            helperText="Use el correo con el que se registró"
          />

          {/* Campo de Código Secreto (PIN de 4 dígitos) */}
          <Input
            label="Código Secreto"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={pin}
            onChange={handlePinChange}
            required
            maxLength={4}
            ariaLabel="Ingrese su código secreto de 4 números"
            placeholder="• • • •"
            helperText="Ingrese los 4 números de su código secreto"
            className="text-center tracking-widest text-2xl"
          />

          {/* Mensaje de error (si existe) */}
          {error && (
            <div 
              className="bg-red-50 border-l-4 border-red-600 p-4 rounded"
              role="alert"
              aria-live="assertive"
            >
              <div className="flex items-start">
                {/* Icono de advertencia */}
                <svg 
                  className="w-5 h-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" 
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
                <p className="text-red-700 text-base font-medium">
                  {error}
                </p>
              </div>
            </div>
          )}

          {/* Botón de ingresar */}
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            fullWidth
            ariaLabel={loading ? 'Ingresando, por favor espere' : 'Ingresar al sistema'}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </form>

        {/* Enlace de registro */}
        <div className="mt-6 text-center">
          <p className="text-base text-gray-600">
            ¿No tiene cuenta?{' '}
            <a 
              href="/registro" 
              className="text-primary-600 hover:text-primary-700 font-semibold underline underline-offset-2"
            >
              Regístrese aquí
            </a>
          </p>
        </div>

        {/* Sección de confianza y seguridad */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            {/* Icono de candado pequeño */}
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
              />
            </svg>
            <span>Tus datos están protegidos</span>
          </div>
        </div>

        {/* Información adicional de accesibilidad */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400">
            ¿Necesita ayuda? Presione F1 o visite la sección de Ayuda
          </p>
        </div>
      </div>
    </div>
  )
}