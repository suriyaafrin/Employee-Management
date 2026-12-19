
"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import { useEmployeeStore } from "../../store/employeeStore";
import EmployeeDetails from "../../../Component/employeeDetails";

export default function EmployeeDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const id = params.id;

    const employees = useEmployeeStore((state) => state.employees);
    const loading = useEmployeeStore((state) => state.loading);
    const loadEmployees = useEmployeeStore((state) => state.loadEmployees);

    useEffect(() => {
        loadEmployees();
    }, [loadEmployees]);

    if (loading && employees.length === 0) {
        return (
            <div className="p-10 text-center text-emerald-700">
                Loading employee details...
            </div>
        );
    }

    const employee = employees.find(
        (employee) => String(employee.id) === String(id)
    );

    if (!employee) {
        return (
            <div className="p-10 text-center">
                <h2 className="text-xl font-semibold text-gray-700">
                    Employee not found!
                </h2>

                <button
                    onClick={() => router.push("/employee")}
                    className="mt-4 rounded-lg bg-emerald-600 px-5 py-2 text-white hover:bg-emerald-700"
                >
                    Back to Employees
                </button>
            </div>
        );
    }

    return <EmployeeDetails employee={employee} />;
}
