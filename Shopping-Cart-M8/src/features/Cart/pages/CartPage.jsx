
import { useSelector } from "react-redux";

import CartItem from "../components/CartItem";
import {selectCartItems,selectCartSubtotal,selectCartTotalQuantity} from "../cartSelectors";

const CartPage = () => {
    const cartItems = useSelector(selectCartItems);
    const subtotal = useSelector(selectCartSubtotal);
    const totalQuantity = useSelector(selectCartTotalQuantity);

    if (cartItems.length === 0) {
        return (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm">
                <h2 className="text-xl font-semibold">
                    Your cart is empty!
                </h2>
                <p className="mt-2 text-gray-500">
                    Add some products to get started.
                </p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold">
                Shopping Cart ({totalQuantity})
            </h1>

            <div className="space-y-4">
                {cartItems.map((item) => (
                    <CartItem key={item.id} item={item} />
                ))}
            </div>

            <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">Order Summary</h2>

                <div className="mt-4 flex justify-between">
                    <span>Subtotal</span>

                    <span className="font-bold">
                        ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                </div>

                <div className="mt-3 flex justify-between border-t pt-3 text-lg font-bold">
                    <span>Total Amount</span>

                    <span className="text-blue-600">
                        ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
