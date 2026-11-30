import { useEffect } from "react";
import { useProducts } from "../../Hooks/useProducts";
import Header from "../../Shared/Header";
import { useParams } from "react-router-dom";

export default function ProductsCategories() {
  const { name } = useParams();
  console.log(name);
  const { loading, categoriesProducts, getAllProductsByCatName } =
    useProducts();

  useEffect(() => {
    getAllProductsByCatName(name);
  }, [name]);
  console.log(categoriesProducts);
  return (
    <>
      <Header />
    </>
  );
}
