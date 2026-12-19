
"use client";

import { useEffect } from "react";
import { useEmployeeStore } from "../store/employeeStore";
import EmployeeCard from "../../Component/employeeCard";

const Page = () => {
    const employees = useEmployeeStore((state) => state.employees);
    const loading = useEmployeeStore((state) => state.loading);
    const loadEmployees = useEmployeeStore((state) => state.loadEmployees);

    useEffect(() => {
        loadEmployees();
    }, [loadEmployees]);

    return (
        <main className="min-h-screen w-full bg-[#F0FDF4] p-5 sm:p-8">
            <div className="w-full space-y-6">

                <div>
                    <p className="text-sm font-semibold tracking-wider text-emerald-600">
                        TEAM MANAGEMENT
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-gray-800">
                        Employees
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View and manage all employee information.
                    </p>
                </div>

                {loading && employees.length === 0 ? (
                    <p className="p-10 text-center text-gray-500">
                        Loading employees...
                    </p>
                ) : employees.length === 0 ? (
                    <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                        <p className="font-semibold text-gray-700">
                            No Employee Data Found
                        </p>
                        <p className="mt-2 text-sm text-gray-400">
                            Please check your employee data.
                        </p>
                    </div>
                ) : (
                    <EmployeeCard employees={employees} />
                )}

            </div>
        </main>
    );
};

export default Page;
