
import { useSearchParams } from "react-router-dom";
import Button from "../../components/common/Button";

const Users = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const role = searchParams.get("role") || "";

    const search = searchParams.get("search") || "";

    const sort = searchParams.get("sort") || "asc";

    const page = Number(searchParams.get("page")) || 1;

    const usersPerPage = 2;


    const users = [
        { id: 1, name: "admin1", email: "admin1@gmail.com", role: "admin" },
        { id: 2, name: "emp1", email: "emp1@gmail.com", role: "employee" },
        { id: 3, name: "emp2", email: "emp2@gmail.com", role: "employee" },
        { id: 4, name: "admin2", email: "admin2@gmail.com", role: "admin" },
    ];


    const filteredUsers = users.filter((user) => {

        const matchesRole = !role || user.role === role;

        const matchesSearch = user.name
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesRole && matchesSearch;
    });

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        return sort === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });

    const startIndex = (page - 1) * usersPerPage;

    const paginatedUsers = sortedUsers.slice(
        startIndex,
        startIndex + usersPerPage
    );

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);


    const handleSearchChange = (e) => {
        const value = e.target.value;

        setSearchParams((prev) => {

            if (value) {
                prev.set("search", value);
            } else {
                prev.delete("search");
            }

            prev.delete("page")

            return prev;
        });
    };


    const handleRoleChange = (e) => {
        const value = e.target.value;

        setSearchParams((prev) => {

            if (value) {
                prev.set("role", value);
            } else {
                prev.delete("role");
            }

            prev.delete("page")

            return prev;
        });
    };

    const handleSortChange = (e) => {
        const value = e.target.value;

        setSearchParams((prev) => {
            if (value) {
                prev.set("sort", value);
            } else {
                prev.delete("sort");
            }

            prev.delete("page");

            return prev;
        });
    };

    const handleClearFilters = () => {
        setSearchParams({});
    };


    const handleNextPage = () => {
        setSearchParams((prev) => {
            prev.set("page", page + 1);
            return prev;
        })
    }

    const handlePreviousPage = () => {
        setSearchParams((prev) => {

            if (page > 1) {
                prev.set("page", page - 1);
            }

            return prev;
        })
    }


    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <h1 className="text-2xl font-bold mb-4">Users</h1>

            <select
                value={role}
                onChange={handleRoleChange}
                className="border rounded-lg p-2 mb-4"
            >
                <option value="">All Users</option>
                <option value="admin">Admin</option>
                <option value="employee">Employee</option>
            </select>

            <select
                value={sort}
                onChange={handleSortChange}
                className="border rounded-lg p-2 mb-4 ml-3"
            >
                <option value="asc">Name: A to Z</option>
                <option value="desc">Name: Z to A</option>
            </select>

            <input
                type="text"
                value={search}
                onChange={handleSearchChange}
                placeholder="Search users by name..."
                className="border rounded-lg p-2 mb-4 w-full"
            />

            <Button
                onClick={handleClearFilters}
                variant='primary'
            >
                Clear Filters
            </Button>

            <div className="space-y-3 mt-8">

                {paginatedUsers.length > 0 ? (

                        paginatedUsers.map((user) => (
                            <div key={user.id} className="border p-3 rounded-lg">

                                <p className="font-semibold">{user.name}</p>
                                <p>{user.email}</p>
                                <p className="text-sm text-gray-500">
                                    Role: {user.role}
                                </p>
                            </div>
                        ))
                    ) : (

                    <p className="text-center text-gray-500 py-6">
                        No users found.
                    </p>
                )}

            </div>


            <div className="flex gap-3 mt-6">
                <Button
                    onClick={handlePreviousPage}
                    disabled={page === 1}
                    variant='primary'
                    className="disabled:opacity-50"
                >
                    Previous
                </Button>

                <Button
                    onClick={handleNextPage}
                    disabled={page >= totalPages}
                    variant='primary'
                    className="disabled:opacity-50"
                >
                    Next
                </Button>
            </div>

            <div className="flex gap-5 mt-4">
                <p className="text-gray-600">
                    Page {page} of {totalPages}
                </p>

                <p className="text-gray-600">
                    Total Users: {filteredUsers.length}
                </p>

            </div>

        </div>
    );
};

export default Users;
