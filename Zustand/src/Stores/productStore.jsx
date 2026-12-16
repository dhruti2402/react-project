import { create } from "zustand";

const useProductStore = create((set) => ({

    products: [],
    loading: false,
    error: null,

    fetchProducts: async () => {
        try {
            set({
                loading: true,
                error: null
            })

            const response = await fetch("https://fakestoreapi.com/products");

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }


            const data = await response.json();


            set({
                products: data,
                loading: false
            })



        } catch (error) {
            set({
                error: error.message,
                loading: false
            });
        }
    }
}))


export default useProductStore;