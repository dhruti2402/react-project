import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = ({ links }) => {
    return (
        <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">

            <h2 className="text-xl font-bold mb-6">
                Navigation
            </h2>

            <nav className="space-y-2">
                {links.map((link) => (

                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/admin" || link.path === "/employee"}
                        className={({ isActive }) =>
                            `block px-4 py-2 rounded-lg ${isActive
                                ? "bg-blue-600"
                                : "hover:bg-gray-800"
                            }`
                        }
                    >

                        {link.label}

                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
