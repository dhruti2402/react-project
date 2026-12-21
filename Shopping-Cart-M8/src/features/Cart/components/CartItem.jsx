
import { useDispatch } from "react-redux";

import {increaseQuantity,decreaseQuantity,removeFromCart} from "../cartSlice";

import Button from "../../../components/common/Button";
import QuantityControl from "../../../components/common/QuantityControl";

const CartItem = ({ item }) => {
    const dispatch = useDispatch();

    return (
        <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 sm:flex-row sm:items-center">
            <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 rounded-lg object-cover"
            />

            <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>

                <p className="mt-1 text-blue-600 font-bold">
                    ₹{item.price.toLocaleString("en-IN")}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                    Item total: ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
            </div>

            <QuantityControl
                quantity={item.quantity}
                onIncrease={() => dispatch(increaseQuantity(item.id))}
                onDecrease={() => dispatch(decreaseQuantity(item.id))}
            />

            <Button
                variant="danger"
                onClick={() => dispatch(removeFromCart(item.id))}
            >
                Remove
            </Button>
        </div>
    );
};

export default CartItem;
