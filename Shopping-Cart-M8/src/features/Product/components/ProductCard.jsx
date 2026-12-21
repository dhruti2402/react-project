
import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../../Cart/cartSlice";
import { toggleWishlist } from "../../wishlist/wishlistSlice";

import Button from "../../../components/common/Button";

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const wishlist = useSelector((state) => state.wishlist.items);

    const isWishlisted = wishlist.some(
        (item) => item.id === product.id
    );

    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-sm border">
            <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
            />

            <div className="space-y-3 p-4">
                <h3 className="font-semibold text-gray-800">
                    {product.name}
                </h3>

                <p className="text-lg font-bold text-blue-600">
                    ₹{product.price.toLocaleString("en-IN")}
                </p>

                <div className="flex flex-wrap gap-2">
                    <Button
                        onClick={() => dispatch(addToCart(product))}
                    >
                        Add to Cart
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={() => dispatch(toggleWishlist(product))}
                    >
                        {isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
