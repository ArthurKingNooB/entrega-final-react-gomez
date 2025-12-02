import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CartPage(){
  const { cart, totalPrice, totalItems, removeItem, clearCart } = useCart();

  if (cart.items.length === 0) {
    return (
      <div>
        <h3>Carrito vacío</h3>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h3>Carrito ({totalItems} unidades)</h3>
      <ul className="list-group mb-3">
        {cart.items.map(item => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{item.title}</strong> <br />
              ${item.price} x {item.quantity} = ${item.price * item.quantity}
            </div>
            <div>
              <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>

      <h4>Total: ${totalPrice}</h4>
      <div className="mt-3">
        <Link to="/checkout" className="btn btn-success me-2">Ir a pagar</Link>
        <button className="btn btn-outline-secondary" onClick={clearCart}>Vaciar carrito</button>
      </div>
    </div>
  );
}
