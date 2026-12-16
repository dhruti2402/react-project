import useCartStore from "../Stores/cartStore";

const Cart = () => {

    const cart = useCartStore(
        (state) => state.cart
    );

    const removeFromCart = useCartStore(
        (state) => state.removeFromCart
    );

    const updateQuantity = useCartStore(
        (state) => state.updateQuantity
    );

    const clearCart = useCartStore(
        (state) => state.clearCart
    );

    const totalPrice = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    return (
        <div className="bg-white border rounded-xl p-5">

            <h2 className="text-2xl font-bold mb-4">
                Shopping Cart
            </h2>

            {cart.length === 0 ? (
                <p className="text-gray-500">
                    Your cart is empty.
                </p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 border-b py-4"
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-16 h-16 object-contain"
                            />

                            <div className="flex-1">
                                <h3 className="font-semibold line-clamp-1">
                                    {item.title}
                                </h3>

                                <p>${item.price}</p>

                                <div className="flex items-center gap-3 mt-2">

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity - 1
                                            )
                                        }
                                        className="border px-3 rounded"
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity + 1
                                            )
                                        }
                                        className="border px-3 rounded"
                                    >
                                        +
                                    </button>

                                </div>
                            </div>

                            <button
                                onClick={() =>
                                    removeFromCart(item.id)
                                }
                                className="text-red-500"
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                    <h3 className="font-bold text-xl mt-5">
                        Total: ${totalPrice.toFixed(2)}
                    </h3>

                    <button
                        onClick={clearCart}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg mt-4"
                    >
                        Clear Cart
                    </button>
                </>
            )}

        </div>
    );
}

export default Cart;