
import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getProducts();

    setProducts(data);
    setLoading(false);
  }, []);

  return {
    products,
    loading,
  };
}

export default useProducts;
