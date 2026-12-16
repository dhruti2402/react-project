import useCartStore from "../Stores/cartStore";
import toast from "react-hot-toast";


const ProductCard = ({ product }) => {

    const addToCart = useCartStore((state) => state.addToCart);

    const handleAddToCart = () => {
        addToCart(product);
        toast.success("Product added to cart!");
    };

    return (
        <div className="border rounded-xl p-4 shadow-sm">

            <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain mb-4"
            />

            <h2 className="font-semibold text-gray-800 line-clamp-2">
                {product.title}
            </h2>

            <p className="text-blue-600 font-bold mt-2">
                ${product.price}
            </p>

            <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-4 w-full hover:bg-blue-700"
            >
                Add to Cart
            </button>

        </div>
    );
}

export default ProductCard;