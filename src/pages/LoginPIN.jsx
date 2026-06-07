import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Fingerprint, Delete, ShieldCheck, Lock } from 'lucide-react';

export default function LoginPIN() {
  const [pin, setPin] = useState('');
  const navigate = useNavigate();

  const handleNumberClick = (num) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      
      // Simular login exitoso al completar 4 dígitos
      if (newPin.length === 4) {
        setTimeout(() => {
          alert("¡PIN Correcto! Bienvenido.");
          navigate('/dashboard');
        }, 500);
      }
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleFingerprint = () => {
    alert("Huella detectada. Acceso concedido.");
    navigate('/dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      
      {/* 1. Encabezado */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          backgroundColor: '#dbeafe',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px'
        }}>
          <Lock size={60} color="#2563EB" />
        </div>
        <h1 style={{ fontSize: '28pt', color: '#1f2937', margin: '0 0 10px 0' }}>Bienvenido</h1>
        <p style={{ fontSize: '18pt', color: '#6b7280', margin: 0 }}>Ingresa tu código de 4 números</p>
      </div>

      {/* 2. Indicador de Progreso */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '50px' }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '3px solid #d1d5db',
              backgroundColor: i < pin.length ? '#2563EB' : 'white',
              transition: 'all 0.3s'
            }}
          />
        ))}
      </div>

      {/* 3. Teclado Numérico */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        width: '100%',
        maxWidth: '400px'
      }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button
            key={num}
            onClick={() => handleNumberClick(num.toString())}
            style={{
              height: '80px',
              backgroundColor: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '15px',
              fontSize: '32pt',
              fontWeight: 'bold',
              color: '#1f2937',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
            }}
          >
            {num}
          </button>
        ))}
        
        {/* Fila inferior: Huella / 0 / Borrar */}
        <button
          onClick={handleFingerprint}
          style={{
            height: '80px',
            backgroundColor: '#eff6ff',
            border: '2px solid #bfdbfe',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Ingresar con huella"
        >
          <Fingerprint size={40} color="#2563EB" />
        </button>

        <button
          onClick={() => handleNumberClick('0')}
          style={{
            height: '80px',
            backgroundColor: 'white',
            border: '2px solid #e5e7eb',
            borderRadius: '15px',
            fontSize: '32pt',
            fontWeight: 'bold',
            color: '#1f2937',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
          }}
        >
          0
        </button>

        <button
          onClick={handleDelete}
          style={{
            height: '80px',
            backgroundColor: '#fef2f2',
            border: '2px solid #fecaca',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Borrar último número"
        >
          <Delete size={40} color="#dc2626" />
        </button>
      </div>

      {/* 4. Mensaje de Seguridad */}
      <div style={{
        marginTop: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '14pt',
        color: '#6b7280',
        backgroundColor: 'white',
        padding: '10px 20px',
        borderRadius: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
      }}>
        <ShieldCheck size={20} color="#16a34a" />
        <span>Tu código está protegido</span>
      </div>

      {/* ✅ CORRECCIÓN: El botón de registro AHORA está DENTRO del return principal */}
      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <p style={{ fontSize: '14pt', color: '#6b7280', marginBottom: '10px' }}>
          ¿Es tu primera vez aquí?
        </p>
        <button
          onClick={() => navigate('/registro')}
          style={{
            backgroundColor: 'transparent',
            border: '2px solid #2563EB',
            color: '#2563EB',
            padding: '12px 24px',
            fontSize: '16pt',
            fontWeight: 'bold',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#eff6ff'}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          Crear una cuenta nueva
        </button>
      </div>

    </div>
  );
}