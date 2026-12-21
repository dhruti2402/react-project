
import { useDispatch, useSelector } from "react-redux";

import { removeFromWishlist } from "./wishlistSlice"; 
import Button from "../../components/common/Button";

const WishlistPage = () => {
    const dispatch = useDispatch();

    const wishlist = useSelector(
        (state) => state.wishlist.items
    );

    if (wishlist.length === 0) {
        return (
            <div className="rounded-xl bg-white p-10 text-center">
                <h2 className="text-xl font-semibold">
                    Your wishlist is empty!
                </h2>
            </div>
        );
    }

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">
                My Wishlist
            </h1>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {wishlist.map((product) => (
                    <div
                        key={product.id}
                        className="rounded-xl border bg-white p-4"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-40 w-full rounded-lg object-cover"
                        />

                        <h3 className="mt-3 font-semibold">
                            {product.name}
                        </h3>

                        <p className="mt-2 font-bold text-blue-600">
                            ₹{product.price.toLocaleString("en-IN")}
                        </p>

                        <Button
                            variant="danger"
                            onClick={() =>
                                dispatch(removeFromWishlist(product.id))
                            }
                        >
                            Remove
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WishlistPage;
