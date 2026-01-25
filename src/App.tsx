import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import ProductList from "./pages/productList";
import ProductDetail from "./pages/productDetail";
import Admin from "./pages/admin/login";
import AdminProducts from "./pages/admin/listProduct";
import AdminCreateProducts from "./pages/admin/createProduct";
import AdminUpdateProducts from "./pages/admin/updatedProduct";
import AdminDetailProducts from "./pages/admin/detailProduct";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import PublicAdminRoute from "./components/PublicAdminRoute";

function App() {
  console.log('aaa',import.meta.env.BASE_URL_API);
  
  return (
    <BrowserRouter>
      <Routes>
        {/* CUSTOMER */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* ADMIN LOGIN (PUBLIC, BUT REDIRECT IF LOGGED IN) */}
        <Route
          path="/admin"
          element={
            <PublicAdminRoute>
              <Admin />
            </PublicAdminRoute>
          }
        />

        {/* ADMIN (PROTECTED) */}
        <Route
          path="/admin/products"
          element={
            <ProtectedAdminRoute>
              <AdminProducts />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/products/create"
          element={
            <ProtectedAdminRoute>
              <AdminCreateProducts />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/products/:id"
          element={
            <ProtectedAdminRoute>
              <AdminDetailProducts />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/products/update/:id"
          element={
            <ProtectedAdminRoute>
              <AdminUpdateProducts />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
