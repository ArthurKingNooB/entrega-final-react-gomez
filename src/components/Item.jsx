import React from "react";
import { Link } from "react-router-dom";

export default function Item({ product }) {
  return (
    <div className="card h-100">
      <img src={product.image} className="card-img-top" alt={product.title} style={{height:200,objectFit:'cover'}} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text mb-2">${product.price}</p>
        <div className="mt-auto">
          <Link to={`/product/${product.id}`} className="btn btn-primary">Ver detalle</Link>
        </div>
      </div>
    </div>
  );
}
