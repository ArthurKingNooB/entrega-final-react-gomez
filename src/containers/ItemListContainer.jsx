import React, { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { useParams } from "react-router-dom";

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productosRef = collection(db, "productos");

    getDocs(productosRef)
      .then((res) => {
        const data = res.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        const filtrado = categoryId ? data.filter(p => p.category === categoryId) : data;
        setItems(filtrado);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <h2>Cargando...</h2>;

  return (
    <div>
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </div>
  );
};

export default ItemListContainer;
