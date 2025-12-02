import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useContext(CartContext);

  const [buyer, setBuyer] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [orderId, setOrderId] = useState(null);

  const handleInput = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      buyer,
      items,
      total: totalPrice(),
      date: Timestamp.now()
    };

    const ordersRef = collection(db, "orders");

    const doc = await addDoc(ordersRef, order);

    setOrderId(doc.id);
    clearCart();
  };

  if (orderId)
    return <h2>¡Gracias por tu compra! Tu número de pedido es: {orderId}</h2>;

  return (
    <div>
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          value={buyer.name}
          onChange={handleInput}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={buyer.email}
          onChange={handleInput}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Teléfono"
          value={buyer.phone}
          onChange={handleInput}
          required
        />

        <button type="submit">Confirmar compra</button>
      </form>
    </div>
  );
};

export default CheckoutPage;
