import React, { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const increment = () => setCount(prev => Math.min(stock, prev + 1));
  const decrement = () => setCount(prev => Math.max(1, prev - 1));

  return (
    <div>
      <div className="d-flex align-items-center mb-2">
        <button className="btn btn-outline-secondary" onClick={decrement}>-</button>
        <div className="px-3">{count}</div>
        <button className="btn btn-outline-secondary" onClick={increment}>+</button>
      </div>
      <button className="btn btn-primary" onClick={() => onAdd(count)} disabled={stock <= 0}>
        Agregar al carrito
      </button>
      {stock <= 0 && <div className="text-danger mt-2">Sin stock</div>}
    </div>
  );
}
