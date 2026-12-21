
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/Cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";

import { saveToStorage } from "../utils/storage";

const store = configureStore({
    reducer: {
        cart: cartReducer,
        wishlist: wishlistReducer,
    },
});

store.subscribe(() => {
    const state = store.getState();

    saveToStorage("cart", state.cart.items);
    saveToStorage("wishlist", state.wishlist.items);
});

export default store;
