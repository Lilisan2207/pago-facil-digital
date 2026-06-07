import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Payment from './pages/Payment';
import VerifyInvoice from './pages/VerifyInvoice';
import PaymentHistory from "./pages/PaymentHistory";
import PaymentSuccess from "./pages/PaymentSuccess";

function App() {
  return (
    <Routes>
      {/* Ruta por defecto: página de bienvenida */}
      <Route path="/" element={<Welcome />} />
      <Route path="/historial" element={<PaymentHistory />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
      
      {/* Rutas de autenticación */}
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      
      {/* Rutas principales */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/pago" element={<Payment />} />
      <Route path="/verificar-factura" element={<VerifyInvoice />} />
      
      {/* Ruta 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;