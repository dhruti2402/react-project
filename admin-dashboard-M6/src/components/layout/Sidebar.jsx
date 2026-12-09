
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Products", path: "/products" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">

      <h2 className="text-2xl font-bold mb-8">
        My Admin
      </h2>

      <nav className="flex flex-col gap-3">

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            // end={link.path === "/"}
            className={({ isActive }) =>
              `px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;
