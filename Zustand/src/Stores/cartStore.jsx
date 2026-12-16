import { create } from "zustand";
import { persist } from "zustand/middleware";
import React from 'react'

const useCartStore = create(persist((set) => ({

    cart: [],

    addToCart: (product) => set((state) => {
        const existingProduct = state.cart.find((item) => item.id === product.id)

        if (existingProduct) {
            return {
                cart: state.cart.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                )
            }
        }

        return {

            cart: [...state.cart, { ...product, quantity: 1 }]

        }
    }),


    removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter(
            (item) => item.id !== id
        )
    })),


    updateQuantity: (id, quantity) => set((state) => ({
        cart: state.cart
            .map((item) =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            )
            .filter((item) => item.quantity > 0)
    })),


    clearCart: () => set({ cart: [] })
}),


    {
        name: "shopping-cart-storage",

        partialize: (state) => ({
            cart: state.cart
        })
    }
)
)

export default useCartStore

