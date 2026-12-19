
"use client";

import { useEmployeeStore } from "../app/store/employeeStore";
import DepartmentCard from "./departmentCard";

export default function DepartmentList({ onDelete }) {

    const employees = useEmployeeStore(
        (state) => state.employees
    );


    const departments = [
        ...new Set(
            employees
                .map(
                    (employee) =>
                        employee.company?.department ||
                        employee.department
                )
                .filter(Boolean)
        ),
    ];


    if (departments.length === 0) {
        return (
            <div className="rounded-xl bg-white p-8 text-center text-gray-500">
                No departments found.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {departments.map((department) => (
                <DepartmentCard
                    key={department}
                    department={department}
                    onDelete={onDelete}
                />
            ))}

        </div>
    );
}
