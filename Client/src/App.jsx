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
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AdminTheme } from "./Theme/AdminTheme";
import ProtectRoute from "./lib/Routes/ProtectRoute";
import Unauthorized from "./lib/Routes/Unautherized";
import ManageCategories from "./Components/Admin/Manage/Categories/ManageCategories";
import ManageProducts from "./Components/Admin/Manage/Products/ManageProducts";
import ManageRequests from "./Components/Admin/Manage/Requests/ManageRequests";

function App() {
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/unautherized" element={<Unauthorized />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/category/:name/products"
          element={<ProductsCategories />}
        />
        <Route path="/products" element={<Products />} />

        {/* admin routes */}

        <Route
          path="/admin"
          element={
            <ProtectRoute allowedRoles={["admin"]}>
              <ThemeProvider theme={AdminTheme}>
                <CssBaseline />
                <AdminLayout />
              </ThemeProvider>
            </ProtectRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<ManageCategories />} />
          <Route path="products" element={<ManageProducts />} />
          <Route path="requests" element={<ManageRequests />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
