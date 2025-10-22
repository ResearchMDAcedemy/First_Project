import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from "@stripe/react-stripe-js";
import axios from "axios";

const ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#333",
      "::placeholder": { color: "#bbb" },
      fontFamily: "inherit",
      letterSpacing: "0.9px",
      padding: "10px 14px",
    },
    invalid: { color: "#dc3545" },
  },
};

const PaymentPage = ({ showNotification }) => {
  const { courseId } = useParams();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [cardholder, setCardholder] = useState("");

  // Example cart for the left column
  const cart = [
    {
      name:
        courseId === "1"
          ? "Advanced Biostatistics for Clinical Trials"
          : "Effective Manuscript Preparation & Submission",
      price: 999.0,
    },
  ];
  const tax = 0;
  const total = cart.reduce((sum, item) => sum + item.price, 0) + tax;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setMessage("");

    try {
      // ✅ FIX: Added 'currency' parameter
      const response = await axios.post(
        "http://localhost:5000/api/payments/create-payment-intent",
        {
          amount: Math.round(total * 100), // cents for Stripe
          currency: "usd", // ✅ This was missing!
        }
      );
      const clientSecret = response.data.clientSecret;

      // Only CardNumberElement needed for payment method
      const cardNumber = elements.getElement(CardNumberElement);
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardNumber,
          billing_details: { name: cardholder },
        },
      });

      if (result.error) {
        setMessage(result.error.message);
        if (showNotification)
          showNotification(`Payment failed: ${result.error.message}`, "error");
      } else if (
        result.paymentIntent &&
        result.paymentIntent.status === "succeeded"
      ) {
        setMessage("Payment successful!");
        if (showNotification)
          showNotification("Payment successful!", "success");

        // ✅ Mark course as paid in localStorage
        localStorage.setItem(`paid_course_${courseId}`, "1");

        // ✅ Optional: Update backend payment status

        const token = localStorage.getItem("token");
        let userId = null;
        if (token) {
          const base64Payload = token.split(".")[1];
          userId = JSON.parse(atob(base64Payload)).user.id;
        }
        if (userId && token) {
          await axios.post(
            "http://localhost:5000/api/payment-status",
            {
              userId,
              courseId: parseInt(courseId),
            },
            {
              headers: {
                "x-auth-token": token,
              },
            }
          );
        }

        setTimeout(() => navigate(`/courses/${courseId}`), 1800);
      }
    } catch (error) {
      console.error("Payment error:", error);
      setMessage("Payment initialization failed.");
      if (showNotification)
        showNotification("Payment initialization failed.", "error");
    }
    setIsProcessing(false);
  };

  // --- UI styles (unchanged) ---
  const wrapper = {
    maxWidth: 810,
    margin: "40px auto",
    display: "flex",
    borderRadius: 20,
    background: "#fff",
    boxShadow: "0 6px 40px rgba(80,80,150,0.10)",
  };
  const summary = {
    flex: 1,
    background: "#f5f7fb",
    padding: 32,
    borderRadius: "20px 0 0 20px",
  };
  const paycol = {
    flex: 1.2,
    padding: 32,
    borderRadius: "0 20px 20px 0",
    background: "#fff",
  };
  const label = {
    fontWeight: 500,
    marginBottom: 8,
    display: "block",
    color: "#495057",
  };
  const input = {
    width: "100%",
    marginBottom: 18,
    border: "1px solid #e8e8ef",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    background: "#f7f9fb",
    outline: "none",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(129deg,#f5f7fb 80%,#a0b3fa 120%)",
        padding: "40px 0",
        fontFamily: "Segoe UI,Roboto,sans-serif",
      }}
    >
      <div style={wrapper}>
        {/* Cart Summary */}
        <div style={summary}>
          <h3 style={{ margin: 0, color: "#4479ef", marginBottom: 18 }}>
            Order Summary
          </h3>
          <div>
            {cart.map((item, i) => (
              <div
                key={i}
                style={{
                  marginBottom: 18,
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 500,
                }}
              >
                <span>{item.name}</span>
                <span>${item.price.toFixed(2)}</span>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                margin: "16px 0",
                color: "#898c99",
              }}
            >
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 24,
                borderTop: "1px solid #eaecec",
                paddingTop: 18,
                fontWeight: 700,
                fontSize: 20,
              }}
            >
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div style={paycol}>
          <h2
            style={{
              textAlign: "center",
              color: "#31356a",
              fontSize: 24,
              marginBottom: 16,
            }}
          >
            Payment Page
          </h2>
          <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
            <label style={label}>Cardholder's Name</label>
            <input
              style={input}
              placeholder="Enter full name"
              value={cardholder}
              onChange={(e) => setCardholder(e.target.value)}
              required
              autoComplete="cc-name"
            />

            <label style={label}>Card Number</label>
            <div
              style={{
                ...input,
                padding: 0,
                height: 46,
                marginBottom: 14,
                background: "#fff",
              }}
            >
              <CardNumberElement options={ELEMENT_OPTIONS} />
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 2 }}>
                <label style={label}>Expiry</label>
                <div
                  style={{
                    ...input,
                    padding: 0,
                    height: 46,
                    marginBottom: 0,
                    background: "#fff",
                  }}
                >
                  <CardExpiryElement options={ELEMENT_OPTIONS} />
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <label style={label}>CVV</label>
                <div
                  style={{
                    ...input,
                    padding: 0,
                    height: 46,
                    marginBottom: 0,
                    background: "#fff",
                  }}
                >
                  <CardCvcElement options={ELEMENT_OPTIONS} />
                </div>
              </div>
            </div>

            <button
              disabled={isProcessing || !stripe}
              type="submit"
              style={{
                marginTop: 24,
                background: isProcessing ? "#c7cdf9" : "#4a69f9",
                color: "white",
                width: "100%",
                padding: 14,
                border: "none",
                borderRadius: 8,
                fontWeight: "bold",
                fontSize: 18,
                cursor: isProcessing ? "not-allowed" : "pointer",
                transition: "background 0.2s",
              }}
            >
              {isProcessing ? "Processing..." : `Pay Now`}
            </button>
          </form>
          {message && (
            <div
              style={{
                marginTop: 24,
                color: message.includes("successful") ? "#28a745" : "#dc3545",
                fontWeight: 500,
                textAlign: "center",
              }}
            >
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
