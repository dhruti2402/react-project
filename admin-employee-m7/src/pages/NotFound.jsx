import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {

    return (

        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <h1 className="text-8xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-500 mt-2">
                Sorry, the page you are looking for doesn't exist.
            </p>

            <Link
                to="/"
                className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
                Go Home
            </Link>
        </div>

    )


}

export default NotFound
