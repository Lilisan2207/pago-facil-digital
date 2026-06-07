import { onCall, HttpsError } from "firebase-functions/v2/https";
import { onRequest } from "firebase-functions/v2/https";
import Stripe from "stripe";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

// Inicializar Firebase Admin
initializeApp();
const db = getFirestore();

// eslint-disable-next-line no-undef
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = onCall(async (request) => {
  try {
    console.log("Iniciando pago:", request.data);
    
    const { amount, service, reference, userId } = request.data;

    if (!amount || !service) {
      throw new HttpsError("invalid-argument", "Faltan datos requeridos.");
    }

    const amountInCents = Math.round(Number(amount) * 100);

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "cop",
            product_data: {
              name: service,
              description: "Referencia: " + (reference || "N/A"),
            },
            unit_amount: amountInCents,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: "http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/pago?status=cancelled",
      metadata: {
        service: service,
        reference: reference || "N/A",
        userId: userId || "guest"
      },
      payment_method_types: ["card"],
    });

    console.log("Checkout Session creada:", session.id);

    return { 
      success: true, 
      url: session.url,
      sessionId: session.id
    };
    
  } catch (error) {
    console.error("Error en Stripe:", error);
    throw new HttpsError("internal", error.message || "Error procesando pago");
  }
});

// Webhook para confirmar pagos y guardar en Firestore
export const confirmPayment = onRequest(async (req, res) => {
  try {
    const event = req.body;
    
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      
      // Guardar en Firestore
      await db.collection("payments").add({
        sessionId: session.id,
        amount: session.amount_total / 100, // Convertir de centavos a pesos
        currency: session.currency,
        service: session.metadata.service,
        reference: session.metadata.reference,
        userId: session.metadata.userId,
        status: "completed",
        paymentMethod: session.payment_method_types[0],
        createdAt: new Date().toISOString(),
        customerEmail: session.customer_email || "N/A"
      });
      
      console.log("Pago guardado en Firestore:", session.id);
    }
    
    res.status(200).send("OK");
  } catch (error) {
    console.error("Error en webhook:", error);
    res.status(500).send("Error");
  }
});