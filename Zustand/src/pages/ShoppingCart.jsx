import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

const ShoppingCart = () => {

    return (
        <div className="min-h-screen bg-gray-50">

            <Navbar />

            <div className="max-w-7xl mx-auto p-6">

                <h2 className="text-2xl font-bold mb-6">
                    Our Products
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2">
                        <ProductList />
                    </div>

                    <div>
                        <Cart />
                    </div>

                </div>

            </div>

        </div>
    );
}

export default ShoppingCart;