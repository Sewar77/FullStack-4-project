import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Categories from "./Components/Categories/Categories";
import Products from "./Components/Products/Products";
import ProductsCategories from "./Components/Products/ProductsCategories";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/category/:name/products"
          element={<ProductsCategories />}
        />
        <Route path="/products" element={<Products />} />
      </Routes>
    </>
  );
}

export default App;
