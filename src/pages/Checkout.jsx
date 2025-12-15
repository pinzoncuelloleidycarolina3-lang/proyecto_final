// src/pages/Checkout.jsx
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import { createOrder } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [processing, setProcessing] = useState(false);
  const nav = useNavigate();

  const total = cart.reduce((s, p) => s + p.price, 0);

  const handlePay = async () => {
    if (cart.length === 0) return alert("Carrito vacío");
    setProcessing(true);
    // Simulación de pago (2s)
    setTimeout(async () => {
      // Crear orden en API
      const order = {
        userId: user?.id || null,
        items: cart,
        total,
        date: new Date().toISOString()
      };
      await createOrder(order);
      clearCart();
      setProcessing(false);
      alert("Pago simulado exitoso. ¡Orden creada!");
      nav("/");
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <div className="mb-4">Usuario: {user?.email || "Invitado"}</div>
      <div className="mb-4">Total a pagar: ${total}</div>
      <button onClick={handlePay} disabled={processing} className="bg-green-600 text-white px-4 py-2 rounded">
        {processing ? "Procesando..." : "Pagar (simulado)"}
      </button>
    </div>
  );
}
