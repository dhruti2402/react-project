
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
    const cartCount = useSelector((state) =>
        state.cart.items.reduce(
            (total, item) => total + item.quantity,
            0
        )
    );

    const wishlistCount = useSelector(
        (state) => state.wishlist.items.length
    );

    const linkStyle = ({ isActive }) =>
        `font-medium ${isActive ? "text-blue-600" : "text-gray-600"}`;

    return (
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b bg-white p-4">
            <h1 className="text-xl font-bold text-blue-600">
                MyStore
            </h1>

            <div className="flex flex-wrap gap-5">
                <NavLink to="/" end className={linkStyle}>
                    Products
                </NavLink>

                <NavLink to="/cart" className={linkStyle}>
                    Cart ({cartCount})
                </NavLink>

                <NavLink to="/wishlist" className={linkStyle}>
                    Wishlist ({wishlistCount})
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
