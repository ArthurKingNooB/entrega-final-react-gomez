import React from "react";
import { useParams } from "react-router-dom";
import ItemListContainer from "../components/ItemListContainer";

const Category = () => {
  const { categoryId } = useParams();

  return (
    <div>
      <ItemListContainer greeting={`Categoría: ${categoryId}`} category={categoryId} />
    </div>
  );
};

export default Category;
