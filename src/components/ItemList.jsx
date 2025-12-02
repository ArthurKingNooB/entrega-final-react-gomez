import React from "react";
import Item from "./Item";

export default function ItemList({ products }) {
  return (
    <div className="row">
      {products.map(p => (
        <div className="col-md-4 mb-3" key={p.id}>
          <Item product={p} />
        </div>
      ))}
    </div>
  );
}
