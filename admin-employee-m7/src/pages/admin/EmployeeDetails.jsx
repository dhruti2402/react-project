import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeDetails = () => {

    const { empId } = useParams();
    const navigate = useNavigate();

    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <button
                onClick={() => navigate("/admin/employees")}

                className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
                <span className="text-xl">←</span>
                Back to Employees
            </button>

            <h1 className="text-2xl font-bold mb-4">
                Employee Details
            </h1>

            <p className="text-gray-600">
                Employee ID: {empId}
            </p>

        </div>
    )
}

export default EmployeeDetails
