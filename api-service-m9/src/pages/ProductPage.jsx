import { useEffect, useState } from "react";

import {
  getProducts,
  replaceProduct,
  deleteProduct,
} from "../services/productService";

import ProductCard from "../components/products/ProductCard";
import ProductForm from "../components/products/ProductForm";
import Loader from "../components/common/Loader";

const ProductPage = () => {
  const [apiProducts, setApiProducts] = useState([]);

  const [customProducts, setCustomProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("customProducts") || "[]");
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "customProducts",
      JSON.stringify(customProducts)
    );
  }, [customProducts]);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getProducts();
      setApiProducts(result.products);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Add or update 
  const handleSave = async (formData) => {
    try {
      setSaving(true);
      setError("");

      if (editingProduct?.isCustom) {
        setCustomProducts((prev) =>
          prev.map((product) =>
            product.id === editingProduct.id
              ? { ...product, ...formData }
              : product
          )
        );
      } else if (editingProduct) {
        const updatedProduct = await replaceProduct(
          editingProduct.id,
          formData
        );

        setApiProducts((prev) =>
          prev.map((product) =>
            product.id === editingProduct.id
              ? { ...product, ...updatedProduct }
              : product
          )
        );
      } else {
        const newProduct = {
          id: Date.now(),
          ...formData,
          isCustom: true,
        };

        setCustomProducts((prev) => [newProduct, ...prev]);
      }

      setEditingProduct(null);
      setShowForm(false);
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    try {
      setError("");

      if (product.isCustom) {
        setCustomProducts((prev) =>
          prev.filter((item) => item.id !== product.id)
        );
      } else {
        await deleteProduct(product.id);

        setApiProducts((prev) =>
          prev.filter((item) => item.id !== product.id)
        );
      }
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  if (loading) return <Loader />;

  const products = [...customProducts, ...apiProducts];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Product Management
        </h1>

        <button
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Add Product
        </button>
      </div>

      {error && (
        <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      {showForm && (
        <div className="mb-8">
          <ProductForm
            editingProduct={editingProduct}
            onSave={handleSave}
            onCancel={() => {
              setEditingProduct(null);
              setShowForm(false);
            }}
          />

          {saving && (
            <p className="text-blue-600 mt-2">
              Saving product...
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={(selectedProduct) => {
              setEditingProduct(selectedProduct);
              setShowForm(true);
            }}
            onDelete={() => handleDelete(product)}
          />
        ))}
      </div>

    </div>
  );
};

export default ProductPage;