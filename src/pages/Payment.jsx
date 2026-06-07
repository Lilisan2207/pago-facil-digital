import { useState } from "react";
import StripeCheckout from "../components/StripeCheckout";

// Lista de servicios disponibles
const SERVICES = [
  { id: "energia", name: "Energía (Luz)", icon: "⚡", baseAmount: 150000 },
  { id: "agua", name: "Agua", icon: "💧", baseAmount: 80000 },
  { id: "movistar", name: "Movistar", icon: "📱", baseAmount: 89900 },
  { id: "claro", name: "Claro", icon: "📶", baseAmount: 79900 },
  { id: "etb", name: "ETB", icon: "🌐", baseAmount: 99900 },
  { id: "dtv", name: "DTV (Televisión)", icon: "📺", baseAmount: 95000 },
];

export default function Payment() {
  const [step, setStep] = useState(1); // 1: Selección, 2: Referencia, 3: Confirmación, 4: Pago
  const [selectedService, setSelectedService] = useState(null);
  const [reference, setReference] = useState("");
  const [amount, setAmount] = useState(0);

  // Cuando se selecciona un servicio
  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setReference("");
    setAmount(0);
    setStep(2); // Ir a ingresar referencia
  };

  // Cuando se ingresa la referencia
  const handleReferenceSubmit = () => {
    if (reference.trim() && selectedService) {
      setAmount(selectedService.baseAmount);
      setStep(3); // Ir a confirmación con monto
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f5f7fa",
      padding: "20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      paddingTop: "40px"
    }}>
      <div style={{
        maxWidth: "600px",
        width: "100%",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        overflow: "hidden"
      }}>
        {/* Header */}
        <div style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "25px 20px",
          textAlign: "center"
        }}>
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: "600" }}>
            {step === 1 && "Selecciona tu Servicio"}
            {step === 2 && "Ingresa tu Referencia"}
            {step === 3 && "Confirma tu Pago"}
            {step === 4 && "Pago Seguro"}
          </h2>
          <p style={{ margin: "10px 0 0 0", opacity: 0.9, fontSize: "14px" }}>
            {step === 1 && "Elige el servicio que deseas pagar"}
            {step === 2 && "Ingresa el número de referencia de tu recibo"}
            {step === 3 && "Verifica los datos antes de continuar"}
            {step === 4 && "Completa tu pago de forma segura"}
          </p>
        </div>

        {/* PASO 1: Selección de Servicio */}
        {step === 1 && (
          <div style={{ padding: "30px 20px" }}>
            <div style={{ marginBottom: "20px" }}>
              <h3 style={{ margin: "0 0 15px 0", color: "#333", fontSize: "18px" }}>
                Servicios Disponibles
              </h3>
              <div style={{ display: "grid", gap: "12px" }}>
                {SERVICES.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "20px",
                      backgroundColor: "white",
                      border: "2px solid #e0e0e0",
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      textAlign: "left",
                      width: "100%"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#007bff";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,123,255,0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#e0e0e0";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#f0f7ff",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "15px",
                      fontSize: "24px",
                      flexShrink: 0
                    }}>
                      {service.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, fontWeight: "600", fontSize: "16px", color: "#333" }}>
                        {service.name}
                      </p>
                    </div>
                    <div style={{ fontSize: "20px", color: "#007bff", marginLeft: "10px" }}>
                      →
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: Ingresar Referencia */}
        {step === 2 && selectedService && (
          <div style={{ padding: "30px 20px" }}>
            <div style={{
              backgroundColor: "#f8f9fa",
              borderRadius: "12px",
              padding: "25px",
              marginBottom: "25px"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "25px"
              }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  backgroundColor: "#ffd700",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "15px",
                  fontSize: "28px"
                }}>
                  {selectedService.icon}
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>SERVICIO</p>
                  <p style={{ margin: 0, fontWeight: "600", fontSize: "18px" }}>
                    {selectedService.name}
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{
                  display: "block",
                  marginBottom: "10px",
                  fontSize: "14px",
                  color: "#333",
                  fontWeight: "600"
                }}>
                  Número de Referencia / Contrato *
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleReferenceSubmit()}
                  placeholder="Ej: 123456789"
                  autoFocus
                  style={{
                    width: "100%",
                    padding: "15px",
                    border: "2px solid #ddd",
                    borderRadius: "8px",
                    fontSize: "16px",
                    boxSizing: "border-box",
                    outline: "none"
                  }}
                />
                <p style={{ margin: "10px 0 0 0", fontSize: "13px", color: "#999" }}>
                  Ingresa el número que aparece en tu recibo o factura
                </p>
              </div>

              <button 
                onClick={handleReferenceSubmit}
                disabled={!reference.trim()}
                style={{
                  width: "100%",
                  padding: "16px",
                  backgroundColor: reference.trim() ? "#007bff" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: reference.trim() ? "pointer" : "not-allowed",
                  transition: "all 0.3s"
                }}
              >
                Continuar
              </button>

              <button 
                onClick={() => setStep(1)}
                style={{
                  marginTop: "15px",
                  padding: "12px",
                  backgroundColor: "transparent",
                  color: "#666",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  cursor: "pointer",
                  width: "100%",
                  fontSize: "14px"
                }}
              >
                ← Volver a servicios
              </button>
            </div>
          </div>
        )}

        {/* PASO 3: Confirmación con Monto */}
        {step === 3 && selectedService && (
          <div style={{ padding: "30px 20px" }}>
            <div style={{
              backgroundColor: "#fff9e6",
              border: "2px solid #ffd700",
              borderRadius: "12px",
              padding: "25px",
              marginBottom: "25px",
              textAlign: "center"
            }}>
              <p style={{ margin: 0, color: "#666", fontSize: "14px", marginBottom: "10px" }}>
                Total a Pagar
              </p>
              <h1 style={{
                margin: 0,
                fontSize: "48px",
                fontWeight: "bold",
                color: "#333"
              }}>
                ${amount.toLocaleString()} COP
              </h1>
            </div>

            <div style={{
              backgroundColor: "#f8f9fa",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "25px"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px"
              }}>
                <div style={{
                  width: "60px",
                  height: "60px",
                  backgroundColor: "#ffd700",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: "15px",
                  fontSize: "28px"
                }}>
                  {selectedService.icon}
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>SERVICIO</p>
                  <p style={{ margin: 0, fontWeight: "600", fontSize: "18px" }}>
                    {selectedService.name}
                  </p>
                </div>
              </div>

              <div style={{
                padding: "15px",
                backgroundColor: "white",
                borderRadius: "8px",
                border: "1px solid #e0e0e0",
                marginBottom: "10px"
              }}>
                <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
                  <strong>Referencia:</strong> {reference}
                </p>
              </div>
            </div>

            <button 
              onClick={() => setStep(4)}
              style={{
                width: "100%",
                padding: "16px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px"
              }}
            >
              <span>🔒</span>
              <span>Continuar al Pago</span>
            </button>

            <button 
              onClick={() => setStep(2)}
              style={{
                marginTop: "15px",
                padding: "12px",
                backgroundColor: "transparent",
                color: "#666",
                border: "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                width: "100%",
                fontSize: "14px"
              }}
            >
              ← Editar referencia
            </button>
          </div>
        )}

        {/* PASO 4: Formulario de Pago Stripe */}
        {step === 4 && selectedService && (
          <div style={{ padding: "30px 20px" }}>
            <div style={{
              backgroundColor: "#f8f9fa",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "25px"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px"
              }}>
                <span style={{ fontSize: "14px", color: "#666" }}>
                  {selectedService.icon} {selectedService.name}
                </span>
                <span style={{ fontWeight: "600", fontSize: "16px" }}>
                  ${amount.toLocaleString()} COP
                </span>
              </div>
              <div style={{
                borderTop: "1px solid #ddd",
                paddingTop: "10px",
                fontSize: "14px",
                color: "#999"
              }}>
                Ref: {reference}
              </div>
            </div>

            <StripeCheckout 
              amount={amount}
              service={selectedService.name}
              reference={reference}
              onSuccess={() => alert("¡Pago exitoso!")}
            />

            <button 
              onClick={() => setStep(3)}
              style={{
                marginTop: "15px",
                padding: "12px",
                backgroundColor: "transparent",
                color: "#666",
                border: "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                width: "100%",
                fontSize: "14px"
              }}
            >
              ← Volver al resumen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}