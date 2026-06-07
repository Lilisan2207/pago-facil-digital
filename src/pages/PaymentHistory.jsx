import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, query, where, getDocs } from "firebase/firestore";

// Configuración de Firebase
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

export default function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Obtener el usuario actual desde localStorage
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    
    if (!user.email) {
      setError("Debe iniciar sesión para ver su historial");
      setLoading(false);
      return;
    }

    setCurrentUser(user);
    fetchUserPayments(user.email);
  }, []);

  const fetchUserPayments = async (email) => {
    try {
      console.log("🔍 Buscando pagos para:", email);
      
      const paymentsRef = collection(db, "payments");
      
      // 🔑 FILTRO CLAVE: Solo traer los pagos de ESTE usuario
      const q = query(
        paymentsRef, 
        where("customerEmail", "==", email)
      );
      
      const querySnapshot = await getDocs(q);
      
      const paymentsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Ordenar por fecha (más reciente primero)
      paymentsList.sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
      
      console.log("✅ Pagos encontrados:", paymentsList.length);
      setPayments(paymentsList);
    } catch (err) {
      console.error("❌ Error fetching payments:", err);
      setError("Error al cargar el historial");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (status) => {
    const styles = {
      completed: { backgroundColor: "#d4edda", color: "#155724", border: "1px solid #c3e6cb" },
      pending: { backgroundColor: "#fff3cd", color: "#856404", border: "1px solid #ffeaa7" },
      failed: { backgroundColor: "#f8d7da", color: "#721c24", border: "1px solid #f5c6cb" }
    };
    
    return (
      <span style={{
        padding: "4px 12px",
        borderRadius: "12px",
        fontSize: "12px",
        fontWeight: "600",
        ...styles[status]
      }}>
        {status === "completed" ? "Completado" : status === "pending" ? "Pendiente" : "Fallido"}
      </span>
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f7fa",
      padding: "20px"
    }}>
      <div style={{
        maxWidth: "800px",
        margin: "0 auto"
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "30px 20px",
          borderRadius: "16px 16px 0 0",
          textAlign: "center"
        }}>
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "600" }}>
            Historial de Pagos
          </h2>
          {currentUser && (
            <p style={{ margin: "10px 0 0 0", opacity: 0.9, fontSize: "14px" }}>
              Transacciones de <strong>{currentUser.name || currentUser.email}</strong>
            </p>
          )}
        </div>

        {/* Contenido */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "0 0 16px 16px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          padding: "30px 20px"
        }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <div style={{ 
                display: "inline-block",
                width: "40px",
                height: "40px",
                border: "4px solid #f3f3f3",
                borderTop: "4px solid #007bff",
                borderRadius: "50%",
                animation: "spin 1s linear infinite"
              }} />
              <p style={{ marginTop: "15px", color: "#666" }}>Cargando historial...</p>
              <style>{`
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}</style>
            </div>
          ) : error ? (
            <div style={{
              textAlign: "center",
              padding: "40px",
              color: "red",
              backgroundColor: "#fff5f5",
              borderRadius: "8px"
            }}>
              <div style={{ fontSize: "48px", marginBottom: "15px" }}>⚠️</div>
              <p style={{ marginBottom: "20px" }}>{error}</p>
              <button
                onClick={() => navigate("/login")}
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                Ir a Iniciar Sesión
              </button>
            </div>
          ) : payments.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#999"
            }}>
              <div style={{ fontSize: "64px", marginBottom: "20px" }}>📭</div>
              <h3 style={{ margin: "0 0 10px 0", color: "#666" }}>No hay pagos registrados</h3>
              <p style={{ margin: "0 0 20px 0" }}>Realiza tu primer pago para verlo aquí</p>
              <button
                onClick={() => navigate("/dashboard")}
                style={{
                  padding: "12px 24px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px"
                }}
              >
                Ir al Dashboard
              </button>
            </div>
          ) : (
            <div>
              <div style={{ 
                marginBottom: "20px", 
                fontSize: "14px", 
                color: "#666",
                padding: "10px",
                backgroundColor: "#f0f7ff",
                borderRadius: "8px",
                border: "1px solid #d0e7ff"
              }}>
                🔒 <strong>Privacidad:</strong> Solo se muestran tus transacciones personales.
                <br />
                Total de transacciones: <strong>{payments.length}</strong>
              </div>
              
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  style={{
                    backgroundColor: "#f8f9fa",
                    borderRadius: "12px",
                    padding: "20px",
                    marginBottom: "15px",
                    border: "1px solid #e0e0e0",
                    transition: "all 0.3s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "15px"
                  }}>
                    <div>
                      <h3 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#333" }}>
                        {payment.service}
                      </h3>
                      <p style={{ margin: 0, fontSize: "13px", color: "#999" }}>
                        Ref: {payment.reference}
                      </p>
                    </div>
                    {getStatusBadge(payment.status)}
                  </div>

                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "15px",
                    borderTop: "1px solid #e0e0e0"
                  }}>
                    <div>
                      <p style={{ margin: 0, fontSize: "12px", color: "#999" }}>Fecha</p>
                      <p style={{ margin: "5px 0 0 0", fontSize: "14px", color: "#666" }}>
                        {formatDate(payment.createdAt)}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ margin: 0, fontSize: "12px", color: "#999" }}>Monto</p>
                      <p style={{ margin: "5px 0 0 0", fontSize: "18px", fontWeight: "bold", color: "#007bff" }}>
                        ${payment.amount.toLocaleString()} COP
                      </p>
                    </div>
                  </div>

                  <div style={{
                    marginTop: "15px",
                    paddingTop: "15px",
                    borderTop: "1px solid #e0e0e0",
                    fontSize: "12px",
                    color: "#999"
                  }}>
                    <p style={{ margin: 0 }}>
                      ID: {payment.sessionId.substring(0, 20)}...
                    </p>
                    <p style={{ margin: "5px 0 0 0" }}>
                      Método: {payment.paymentMethod === "card" ? "Tarjeta" : payment.paymentMethod}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              flex: 1,
              padding: "12px 24px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600"
            }}
          >
            ← Volver al Dashboard
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: "12px 24px",
              backgroundColor: "white",
              color: "#dc3545",
              border: "1px solid #dc3545",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
  );
}