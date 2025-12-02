import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { items, clearCart, totalPrice } = useContext(CartContext);

  if (items.length === 0)
    return (
      <div>
        <h2>Tu carrito está vacío</h2>
        <Link to="/">Volver a comprar</Link>
      </div>
    );

  return (
    <div>
      <h2>Carrito</h2>

      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total: ${totalPrice()}</h3>

      <button onClick={clearCart}>Vaciar carrito</button>

      <Link to="/checkout">
        <button>Finalizar compra</button>
      </Link>
    </div>
  );
};

export default CartPage;
