import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "./CartItem";

const Cart = () => {
  const { items, clearCart, totalQuantity } = useContext(CartContext);

  if (items.length === 0) {
    return <h2>Carrito vacío</h2>;
  }

  return (
    <div>
      <h2>Carrito</h2>

      {items.map(item => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total de unidades: {totalQuantity}</h3>

      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
};

export default Cart;
