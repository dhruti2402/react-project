
import products from "../data/Products";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-gray-800">
                Our Products
            </h1>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;
