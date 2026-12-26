import { useAuth } from "../context/AuthContext";
import Button from "../components/common/Button";

const stats = [
    {
        title: "Total Users",
        value: "1,250",
        change: "+12.5%",
        icon: "👥",
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Total Products",
        value: "320",
        change: "+8.2%",
        icon: "📦",
        color: "bg-purple-100 text-purple-600",
    },
    {
        title: "Total Orders",
        value: "845",
        change: "+15.3%",
        icon: "🛒",
        color: "bg-green-100 text-green-600",
    },
    {
        title: "Total Revenue",
        value: "₹2,45,000",
        change: "+10.8%",
        icon: "💰",
        color: "bg-orange-100 text-orange-600",
    },
];

const recentActivities = [
    { id: 1, activity: "New user registered", user: "Rahul Sharma", time: "5 minutes ago" },
    { id: 2, activity: "New product added", user: "Admin", time: "20 minutes ago" },
    { id: 3, activity: "Order completed", user: "Priya Patel", time: "1 hour ago" },
    { id: 4, activity: "Product updated", user: "Admin", time: "3 hours ago" },
];

const DashboardPage = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="flex flex-col gap-4 bg-white px-6 py-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Welcome back, {user?.username || user?.name || "Admin"}!
                    </p>
                </div>

                <Button
                    variant="danger"
                    onClick={logout}
                    className="w-auto self-start sm:self-auto"
                >
                    Logout
                </Button>
            </header>
            <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
                <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
                    <h2 className="text-2xl font-bold">
                        Welcome to Admin Dashboard 👋
                    </h2>
                    <p className="mt-2 text-blue-100">
                        Manage your users, products, orders and business activities
                        from one place.
                    </p>
                </section>

                <section>
                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Overview
                    </h2>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.title}
                                className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            {stat.title}
                                        </p>
                                        <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                            {stat.value}
                                        </h3>
                                    </div>

                                    <div className={`rounded-xl p-3 text-2xl ${stat.color}`}>
                                        {stat.icon}
                                    </div>
                                </div>

                                <p className="mt-4 text-sm font-medium text-green-600">
                                    {stat.change} from last month
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-xl bg-white p-6 shadow-sm">
                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Recent Activities
                    </h2>

                    <div className="divide-y divide-gray-100">
                        {recentActivities.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                            >
                                <div>
                                    <p className="font-medium text-gray-800">
                                        {item.activity}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        By {item.user}
                                    </p>
                                </div>

                                <span className="text-sm text-gray-400">
                                    {item.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="mb-5 text-xl font-semibold text-gray-800">
                        Quick Overview
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-gray-700">Users</h3>
                            <p className="mt-2 text-sm text-gray-500">
                                Manage registered users and their account details.
                            </p>
                        </div>

                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-gray-700">Products</h3>
                            <p className="mt-2 text-sm text-gray-500">
                                Add, edit, delete and manage your products.
                            </p>
                        </div>

                        <div className="rounded-xl bg-white p-6 shadow-sm">
                            <h3 className="font-semibold text-gray-700">Orders</h3>
                            <p className="mt-2 text-sm text-gray-500">
                                Review orders and track their current status.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default DashboardPage;