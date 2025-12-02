import React from "react";
import ItemListContainer from "./ItemListContainer";

const Home = () => {
  return (
    <div>
      <h1>Bienvenido a la tienda</h1>
      <ItemListContainer greeting="Nuestros productos" />
    </div>
  );
};

export default Home;
