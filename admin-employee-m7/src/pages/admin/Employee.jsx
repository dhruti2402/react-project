import React from 'react'
import { Link } from 'react-router-dom'
import { useSearchParams } from 'react-router-dom'

const Employees = () => {

    const [searchParams] = useSearchParams();

    const role = searchParams.get("role");
    console.log("Selected role:", role);

    const Emps = [
        { id: 101, name: "emp1" },
        { id: 102, name: "emp2" },
        { id: 103, name: "emp3" },
    ]
    return (
        <div className="bg-white p-6 rounded-xl shadow">
            <h1 className="text-2xl font-bold mb-4">
                Employees
            </h1>

            <div className="space-y-3">

                {Emps.map((emp) => (
                    <div
                        key={emp.id}
                        className="flex justify-between items-center border p-3 rounded-lg"
                    >
                        <span>{emp.name}</span>

                        <Link
                            to={`/admin/employees/${emp.id}`}
                            className="text-blue-600 hover:underline"
                        >
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Employees
