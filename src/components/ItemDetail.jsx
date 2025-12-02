import React, { useState } from "react";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function ItemDetail({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (quantity) => {
    addItem({ id: product.id, title: product.title, price: product.price, stock: product.stock, image: product.image }, quantity);
    setAdded(true);
  };

  return (
    <div className="row">
      <div className="col-md-6">
        <img src={product.image} alt={product.title} className="img-fluid" />
      </div>
      <div className="col-md-6">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><strong>${product.price}</strong></p>
        <p>Stock: {product.stock}</p>

        {!added ? (
          product.stock > 0 ? (
            <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
          ) : (
            <div className="alert alert-warning">Producto sin stock</div>
          )
        ) : (
          <div>
            <Link to="/cart" className="btn btn-success me-2">Ir al carrito</Link>
            <Link to="/" className="btn btn-outline-secondary">Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  );
}
