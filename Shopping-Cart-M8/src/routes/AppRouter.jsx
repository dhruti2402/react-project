
import { Routes, Route } from "react-router-dom";

import AppLayout from "../components/Layout/AppLayout";

import CartPage from "../features/Cart/pages/CartPage";
import ProductsPage from "../features/Product/pages/ProductsPage";
import WishlistPage from "../features/wishlist/WishlistPage";

const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<ProductsPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
