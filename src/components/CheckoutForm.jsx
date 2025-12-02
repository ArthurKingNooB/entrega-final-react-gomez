import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/firestoreService";

export default function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = e => setBuyer({ ...buyer, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!buyer.name || !buyer.email) {
      setError("Completa nombre y email");
      return;
    }
    setLoading(true);
    const order = {
      buyer,
      items: cart.items.map(i => ({ id: i.id, title: i.title, price: i.price, quantity: i.quantity })),
      total: totalPrice
    };
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      console.error(err);
      setError("Error al generar la orden");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="alert alert-success">
        <h4>Compra confirmada</h4>
        <p>Tu número de orden es: <strong>{orderId}</strong></p>
        <p>Guarda este id para consultas.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label>Nombre</label>
        <input name="name" value={buyer.name} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label>Email</label>
        <input name="email" value={buyer.email} onChange={handleChange} className="form-control" />
      </div>
      <div className="mb-3">
        <label>Teléfono</label>
        <input name="phone" value={buyer.phone} onChange={handleChange} className="form-control" />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? "Generando orden..." : "Confirmar compra"}
      </button>
    </form>
  );
}
