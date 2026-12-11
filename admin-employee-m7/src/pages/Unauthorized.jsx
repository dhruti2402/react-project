import React from 'react'

const Unauthorized = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            
            <h1 className="text-6xl font-bold text-red-600">403</h1>

            <h2 className="text-2xl font-bold mt-4">
                Access Denied
            </h2>

            <p className="text-gray-600 mt-2">
                You don't have permission to access this page.
            </p>

        </div>
    )
}

export default Unauthorized
