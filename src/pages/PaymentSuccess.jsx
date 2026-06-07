import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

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
const db = getFirestore(app);

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const savePayment = async () => {
      try {
        // Obtener el session_id de la URL
        const sessionId = searchParams.get("session_id");

        if (!sessionId) {
          setError("No se encontró el ID de la sesión");
          setSaving(false);
          return;
        }

        // Obtener el usuario actual desde localStorage
        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
        
        if (!currentUser.email) {
          setError("No hay usuario activo. Inicie sesión nuevamente.");
          setSaving(false);
          return;
        }

        // Obtener datos del pago desde localStorage
        const paymentData = JSON.parse(localStorage.getItem("pendingPayment") || "{}");

        if (!paymentData.amount || !paymentData.service) {
          setError("No se encontraron datos del pago");
          setSaving(false);
          return;
        }

        // Guardar en Firestore CON LOS DATOS REALES DEL USUARIO
        await addDoc(collection(db, "payments"), {
          sessionId: sessionId,
          amount: paymentData.amount,
          currency: "cop",
          service: paymentData.service,
          reference: paymentData.reference || "N/A",
          status: "completed",
          paymentMethod: "card",
          userId: currentUser.uid || "",        // ID del usuario
          customerEmail: currentUser.email,     // Email real del usuario
          customerName: currentUser.name || "", // Nombre del usuario
          createdAt: new Date().toISOString()
        });

        console.log("✅ Pago guardado en Firestore:", sessionId);
        console.log("👤 Usuario:", currentUser.email);

        // Limpiar localStorage
        localStorage.removeItem("pendingPayment");

        setSaving(false);
      } catch (err) {
        console.error("❌ Error guardando pago:", err);
        setError("Error al guardar el pago: " + err.message);
        setSaving(false);
      }
    };

    savePayment();
  }, [searchParams]);

  if (saving) {
    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ 
            display: "inline-block",
            width: "50px",
            height: "50px",
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #007bff",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            marginBottom: "20px"
          }} />
          <h2 style={{ color: "#333" }}>Guardando tu pago...</h2>
          <p style={{ color: "#666" }}>Por favor espera</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px"
      }}>
        <div style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "500px"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>❌</div>
          <h2 style={{ color: "#dc3545", marginBottom: "10px" }}>Error</h2>
          <p style={{ color: "#666", marginBottom: "30px" }}>{error}</p>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 24px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f7fa",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        textAlign: "center",
        maxWidth: "500px"
      }}>
        <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
        <h2 style={{ color: "#28a745", marginBottom: "10px" }}>¡Pago Exitoso!</h2>
        <p style={{ color: "#666", marginBottom: "30px" }}>
          Tu pago ha sido procesado correctamente y guardado en el historial.
        </p>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => navigate("/historial")}
            style={{
              flex: 1,
              padding: "12px 24px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold"
            }}
          >
            Ver Historial
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              flex: 1,
              padding: "12px 24px",
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Ir al Inicio
          </button>
        </div>
      </div>
    </div>
  );
}