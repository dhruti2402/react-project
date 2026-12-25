import { FiEdit2, FiTrash2 } from "react-icons/fi";

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow p-4">

      <img
        src={
          product.thumbnail ||
          "https://placehold.co/400x300?text=No+Image"
        }
        alt={product.title}
        className="w-full h-44 object-contain mb-3"
      />

      <h2 className="font-semibold text-lg">
        {product.title}
      </h2>

      <p className="text-gray-600 mt-2">
        ₹{product.price.toLocaleString("en-IN")}
      </p>

      {product.isCustom && (
        <p className="text-xs text-green-600 mt-2">
          Added by you
        </p>
      )}

      <div className="flex gap-3 mt-4">

        <button
          onClick={() => onEdit(product)}
          className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg"
        >
          <FiEdit2 size={16} />
          Edit
        </button>

        <button
          onClick={onDelete}
          className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
        >
          <FiTrash2 size={16} />
          Delete
        </button>

      </div>
    </div>
  );
};

export default ProductCard;