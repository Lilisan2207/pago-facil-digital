import { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFunctions, httpsCallable, connectFunctionsEmulator } from "firebase/functions";

// ============================================
// CONFIGURACIÓN DE FIREBASE
// ============================================
const firebaseConfig = {
  apiKey: "AIzaSyASfWfyHGE9IS2ZBAtAmA7a7aR1Zy2EeW8",
  authDomain: "pago-facil-88.firebaseapp.com",
  projectId: "pago-facil-88",
  storageBucket: "pago-facil-88.firebasestorage.app",
  messagingSenderId: "169027234380",
  appId: "1:169027234380:web:099231de6031e0791da2e9",
  measurementId: "G-6TPCFGFD3R"
};

const app = initializeApp(firebaseConfig);
const functions = getFunctions(app, "us-central1");
connectFunctionsEmulator(functions, "127.0.0.1", 5001);

// ============================================
// COMPONENTE STRIPE CHECKOUT
// ============================================
export default function StripeCheckout({ amount, service, reference }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const createCheckoutSession = async () => {
      try {
        console.log("Creando Checkout Session con:", { amount, service, reference });
        
        // Guardar datos en localStorage antes de ir a Stripe
        localStorage.setItem("pendingPayment", JSON.stringify({
          amount,
          service,
          reference
        }));
        
        const createPaymentIntent = httpsCallable(functions, "createPaymentIntent");
        const result = await createPaymentIntent({ amount, service, reference });
        
        console.log("Respuesta recibida:", result.data);
        
        if (result.data.success && result.data.url) {
          window.location.href = result.data.url;
        } else {
          console.error("Error: No se recibió URL", result.data);
          setError("Error al iniciar el pago. Intenta de nuevo.");
        }
      } catch (err) {
        console.error("Error llamando a Firebase:", err);
        setError("Error de conexión. Verifica que el emulador esté corriendo.");
      } finally {
        setLoading(false);
      }
    };

    createCheckoutSession();
  }, [amount, service, reference]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <div style={{ 
          display: "inline-block",
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #007bff",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          marginBottom: "10px"
        }} />
        <p>Redirigiendo a Stripe Checkout...</p>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        color: "red", 
        textAlign: "center", 
        padding: "20px",
        backgroundColor: "#fff5f5",
        borderRadius: "8px",
        border: "1px solid #fed7d7"
      }}>
        {error}
      </div>
    );
  }

  return null;
}