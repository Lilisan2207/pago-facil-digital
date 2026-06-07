import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { CheckCircle, Shield } from 'lucide-react';
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function Register() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cedula: '',
    phone: '',
    address: '',
    pin: '',
    pinConfirm: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'cedula' || name === 'phone') {
      const numbersOnly = value.replace(/\D/g, '');
      if (numbersOnly.length <= 10) {
        setFormData({ ...formData, [name]: numbersOnly });
      }
      return;
    }

    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handlePinChange = (e) => {
    const { name, value } = e.target;
    const numbersOnly = value.replace(/\D/g, '');
    
    if (numbersOnly.length <= 4) {
      setFormData({ ...formData, [name]: numbersOnly });
      setError('');
    }
  };

  const handleNext = () => {
    setError('');

    if (!formData.name.trim()) {
      setError('Por favor, ingrese su nombre completo');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Ingrese un correo electrónico válido');
      return;
    }
    if (!formData.cedula.trim() || formData.cedula.length < 6) {
      setError('La cédula debe tener al menos 6 números');
      return;
    }

    setStep(2);
  };

  const handleBack = () => {
    setError('');
    setStep(1);
  };

  const handleRegister = async () => {
    setError('');
    setLoading(true);

    try {
      if (formData.pin.length !== 4) {
        setError('El código secreto debe tener exactamente 4 números');
        setLoading(false);
        return;
      }

      if (formData.pin !== formData.pinConfirm) {
        setError('Los códigos secretos no coinciden');
        setLoading(false);
        return;
      }

      const obviousPins = ['0000', '1111', '1234', '4321', '9999'];
      if (obviousPins.includes(formData.pin)) {
        setError('Elija un código menos obvio (no use 1234, 0000, etc.)');
        setLoading(false);
        return;
      }

      const internalPassword = `PIN_${formData.pin}_2026`;

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email.trim().toLowerCase(),
        internalPassword
      );

      const userId = userCredential.user.uid;

      await setDoc(doc(db, 'users', userId), {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        cedula: formData.cedula,
        phone: formData.phone || '',
        address: formData.address || '',
        pin: formData.pin,
        status: 'active',
        createdAt: new Date().toISOString()
      });

      localStorage.setItem('currentUser', JSON.stringify({
        uid: userId,
        email: formData.email,
        name: formData.name,
        cedula: formData.cedula
      }));

      setStep(3);
      setLoading(false);

    } catch (err) {
      console.error('Error al registrar:', err);
      
      if (err.code === 'auth/email-already-in-use') {
        setError('Este correo ya está registrado. Intente con otro o inicie sesión.');
      } else if (err.code === 'auth/invalid-email') {
        setError('El correo electrónico no es válido.');
      } else {
        setError('Error al crear la cuenta: ' + err.message);
      }
      setLoading(false);
    }
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          
          {/* Barra de Progreso */}
          <div className="mb-8">
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-blue-600 -z-10 transform -translate-y-1/2 transition-all duration-500"
                style={{ width: '0%' }}
              ></div>
              
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-blue-600 text-white border-4 border-blue-600">1</div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-gray-200 text-gray-500 border-4 border-gray-200">2</div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-gray-200 text-gray-500 border-4 border-gray-200">3</div>
            </div>
            <div className="flex justify-between mt-2 text-sm font-semibold text-gray-600">
              <span className="text-blue-600 font-bold">Datos</span>
              <span>Seguridad</span>
              <span>Inicio</span>
            </div>
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Crear mi cuenta
            </h1>
            <p className="text-base text-gray-600">
              Paso 1 de 2: Sus datos personales
            </p>
          </div>

          <div className="space-y-4">
            {/* Nombre */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Nombre Completo *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                placeholder="Ejemplo: María González"
              />
              <p className="text-xs text-gray-500 mt-1">
                Como aparece en su documento
              </p>
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Correo Electrónico *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                placeholder="tu@email.com"
              />
              <p className="text-xs text-gray-500 mt-1">
                Lo usará para ingresar al sistema
              </p>
            </div>

            {/* Cédula */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Número de Cédula *
              </label>
              <input
                type="text"
                name="cedula"
                inputMode="numeric"
                value={formData.cedula}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                placeholder="Ejemplo: 1234567890"
              />
              <p className="text-xs text-gray-500 mt-1">
                Solo números, sin puntos ni comas
              </p>
            </div>

            {/* Teléfono */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Teléfono (opcional)
              </label>
              <input
                type="tel"
                name="phone"
                inputMode="numeric"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                placeholder="Ejemplo: 3001234567"
              />
              <p className="text-xs text-gray-500 mt-1">
                Para contactarlo si es necesario
              </p>
            </div>

            {/* Dirección */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Dirección (opcional)
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
                placeholder="Ejemplo: Calle 45 #12-34, Bogotá"
              />
              <p className="text-xs text-gray-500 mt-1">
                Su dirección de residencia
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                <p className="text-red-700 text-base font-medium">{error}</p>
              </div>
            )}

            <Button
              type="button"
              variant="primary"
              fullWidth
              onClick={handleNext}
            >
              Continuar →
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-700 font-semibold underline"
              >
                ← Ya tengo cuenta, iniciar sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          
          {/* Barra de Progreso */}
          <div className="mb-8">
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
              <div 
                className="absolute top-1/2 left-0 h-1 bg-blue-600 -z-10 transform -translate-y-1/2 transition-all duration-500"
                style={{ width: '50%' }}
              ></div>
              
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-green-500 text-white border-4 border-green-500">✓</div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-blue-600 text-white border-4 border-blue-600">2</div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg bg-gray-200 text-gray-500 border-4 border-gray-200">3</div>
            </div>
            <div className="flex justify-between mt-2 text-sm font-semibold text-gray-600">
              <span className="text-green-600">Datos</span>
              <span className="text-blue-600 font-bold">Seguridad</span>
              <span>Inicio</span>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Cree su Código Secreto
            </h1>
            <p className="text-base text-gray-600">
              Paso 2 de 2: Seguridad de su cuenta
            </p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
            <p className="text-blue-800 font-semibold">
              Elija 4 números fáciles de recordar
            </p>
            <p className="text-blue-700 text-sm mt-1">
              Este código lo usará para ingresar y para confirmar sus pagos.
            </p>
            <p className="text-blue-700 text-sm mt-1 font-semibold">
              ¡No lo olvide! No se puede recuperar.
            </p>
          </div>

          <div className="space-y-4">
            {/* PIN */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Código Secreto (4 números) *
              </label>
              <input
                type="text"
                name="pin"
                inputMode="numeric"
                value={formData.pin}
                onChange={handlePinChange}
                required
                maxLength={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg text-center tracking-widest"
                style={{ fontSize: '28px', letterSpacing: '15px' }}
                placeholder="• • • •"
              />
              <p className="text-xs text-gray-500 mt-1 text-center">
                Ejemplo: 3579 (4 números que recuerde fácilmente)
              </p>
            </div>

            {/* Confirmar PIN */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Repita el Código Secreto *
              </label>
              <input
                type="text"
                name="pinConfirm"
                inputMode="numeric"
                value={formData.pinConfirm}
                onChange={handlePinChange}
                required
                maxLength={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none text-lg text-center tracking-widest"
                style={{ fontSize: '28px', letterSpacing: '15px' }}
                placeholder="• • • •"
              />
              <p className="text-xs text-gray-500 mt-1 text-center">
                Escriba los mismos 4 números de arriba
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                <p className="text-red-700 text-base font-medium">{error}</p>
              </div>
            )}

            <Button
              type="button"
              variant="primary"
              loading={loading}
              fullWidth
              onClick={handleRegister}
            >
              {loading ? 'Creando cuenta...' : 'Crear mi cuenta'}
            </Button>

            <button
              type="button"
              onClick={handleBack}
              disabled={loading}
              className="w-full text-blue-600 hover:text-blue-700 font-semibold underline py-3 disabled:opacity-50"
            >
              ← Volver al paso anterior
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="text-center py-8">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¡Todo Listo!
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Tu cuenta <strong>{formData.name.split(' ')[0]}</strong> ha sido creada exitosamente.
              <br/><br/>
              Ya puedes empezar a pagar tus servicios de forma segura.
            </p>
            <Button
              variant="primary"
              fullWidth
              onClick={() => navigate('/dashboard')}
            >
              Ir a Pagar Ahora →
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}