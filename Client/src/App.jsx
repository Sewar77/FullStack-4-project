import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Categories from "./Components/Categories/Categories";
import Register from "./Components/Auth/Register";
import Login from "./Components/Auth/Login";
import { Toaster } from "react-hot-toast";
import AdminLayout from "./Components/Admin/AdminLayout";
import AdminDashboard from "./Components/Admin/AdminDashboard";
import Products from "./Components/Products/Products";
import ProductsCategories from "./Components/Products/ProductsCategories";

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index path="dashboard" element={<AdminDashboard />} />
        </Route>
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
