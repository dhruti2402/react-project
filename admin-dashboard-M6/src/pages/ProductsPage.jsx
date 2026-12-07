
import useProducts from "../features/products/hooks/useProducts";
import ProductList from "../features/products/components/ProductList";
import Loader from "../components/common/Loader";

function ProductsPage() {
  const { products, loading } = useProducts();

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Products
      </h1>

      <ProductList products={products} />
    </div>
  );
}

export default ProductsPage;
