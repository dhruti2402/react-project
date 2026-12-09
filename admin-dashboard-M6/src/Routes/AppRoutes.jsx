import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import MainLayout from "../components/layout/MainLayout";
import Loader from "../components/common/Loader";

const Dashboard = lazy(() => import("../pages/DashboardPage"))
const Users = lazy(() => import("../pages/UsersPage"))
const Products = lazy(() => import("../pages/ProductsPage"))



function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>

        <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </Suspense>

    </MainLayout>
    </BrowserRouter >
  );
}

export default AppRoutes;