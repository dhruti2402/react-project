import { Routes, Route, Navigate } from "react-router-dom";

import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import ProductPage from "../pages/ProductPage";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/products" element={<ProductPage />} />
      </Route>

      <Route path="/" element={<Navigate to="/products" replace />} />

      <Route
        path="*"
        element={<h1 className="p-10">404 - Page Not Found</h1>}
      />
    </Routes>
  );
};

export default AppRoutes;