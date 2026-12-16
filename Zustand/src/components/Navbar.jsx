import useCartStore from "../Stores/cartStore";

const Navbar = () => {

    const cart = useCartStore(
        (state) => state.cart
    );

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <nav className="bg-blue-600 text-white p-4">
            <div className="max-w-7xl mx-auto flex justify-between">

                <h1 className="text-2xl font-bold">
                    Zustand Store
                </h1>

                <h2 className="font-semibold">
                    Cart: {totalItems}
                </h2>

            </div>
        </nav>
    );
}

export default Navbar;