
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchUsers } from "../features/users/userSlice";

function Users() {
    const dispatch = useDispatch();

    const { users, loading, error } = useSelector(
        (state) => state.users
    );

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);


    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-100">
                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-500
                     border-t-transparent"></div>
                    <p className="mt-4 text-lg font-medium text-gray-600">
                        Loading users...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
                <div className="rounded-xl bg-white p-8 text-center shadow-md">
                    <h2 className="text-xl font-bold text-red-600">
                        Something went wrong!
                    </h2>
                    <p className="mt-2 text-gray-600">{error}</p>

                    <button
                        onClick={() => dispatch(fetchUsers())}
                        className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Users Dashboard
                    </h1>
                    <p className="mt-2 text-gray-500">
                        Manage and view all users.
                    </p>
                </div>

                <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
                    <p className="text-sm font-medium text-gray-500">
                        Total Users
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-blue-600">
                        {users.length}
                    </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {users.map((user) => (
                        <div
                            key={user.id}
                            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:translate-y-1
               hover:shadow-lg"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg 
              font-bold text-blue-600">
                                {user.name.charAt(0)}
                            </div>

                            <h2 className="mt-4 text-lg font-semibold text-gray-800">
                                {user.name}
                            </h2>

                            <p className="mt-1 break-words text-sm text-gray-500">
                                {user.email}
                            </p>

                            <p className="mt-3 text-sm text-gray-600">
                                {user.company.name}
                            </p>

                            <span className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-xs 
                            font-medium text-green-700">
                                Active
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Users;
