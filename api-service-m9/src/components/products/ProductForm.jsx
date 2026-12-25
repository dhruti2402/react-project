import { useEffect, useState } from "react";
import Button from "../common/Button";

const initialForm = {
  title: "",
  price: "",
  description: "",
  thumbnail: "",
};

const ProductForm = ({ onSave, editingProduct, onCancel }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        title: editingProduct.title || "",
        price: editingProduct.price || "",
        description: editingProduct.description || "",
        thumbnail: editingProduct.thumbnail || "",
      });
    } else {
      setFormData(initialForm);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Convert uploaded image into Base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        thumbnail: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      <h2 className="text-xl font-bold">
        {editingProduct ? "Update Product" : "Add Product"}
      </h2>

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Product title"
        required
        className="w-full border rounded-lg p-3"
      />

      <input
        name="price"
        type="number"
        min="0"
        step="any"
        value={formData.price}
        onChange={handleChange}
        placeholder="Product price"
        required
        className="w-full border rounded-lg p-3"
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Product description"
        rows="3"
        className="w-full border rounded-lg p-3"
      />

      <div>
        <label className="block font-medium mb-2">
          Upload Product Photo
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      {formData.thumbnail && (
        <div>
          <p className="text-sm text-gray-600 mb-2">
            Image Preview
          </p>

          <img
            src={formData.thumbnail}
            alt="Product preview"
            className="w-40 h-40 object-contain border rounded-lg"
          />
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit">
          {editingProduct ? "Update Product" : "Add Product"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;