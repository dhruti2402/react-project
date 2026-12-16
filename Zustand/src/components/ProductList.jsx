import { useEffect } from "react";

import useProductStore from "../Stores/productStore";

import ProductCard from "./ProductCard";

const ProductList = () => {

    const products = useProductStore(
        (state) => state.products
    );

    const loading = useProductStore(
        (state) => state.loading
    );

    const error = useProductStore(
        (state) => state.error
    );

    const fetchProducts = useProductStore(
        (state) => state.fetchProducts
    );

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    if (loading) {
        return (
            <h2 className="text-center p-10">
                Loading products...
            </h2>
        );
    }

    if (error) {
        return (
            <p className="text-center text-red-500 p-10">
                {error}
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                />
            ))}

        </div>
    );
}

export default ProductList;