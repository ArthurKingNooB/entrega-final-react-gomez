import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar(){
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to="/">MiTienda</Link>
        <div>
          <Link className="nav-link d-inline" to="/">Catálogo</Link>
          <Link className="nav-link d-inline" to="/category/ropa">Ropa</Link>
          <Link className="nav-link d-inline" to="/category/accesorios">Accesorios</Link>
        </div>
        <div className="ms-auto">
          <CartWidget />
        </div>
      </div>
    </nav>
  );
}
