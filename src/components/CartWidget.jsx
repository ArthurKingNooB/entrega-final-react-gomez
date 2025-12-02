import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function CartWidget(){
  const { totalItems } = useCart();
  return (
    <Link to="/cart" className="btn btn-outline-primary position-relative">
      🛒
      <span className="ms-2">Carrito</span>
      {totalItems > 0 && (
        <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
