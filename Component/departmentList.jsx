"use client";

import { useState } from "react";
import DepartmentCard from "./departmentCard";

export default function DepartmentList({
                                           initialDepartments = [],
                                           employees = [],
                                       }) {
    const [departments, setDepartments] = useState(initialDepartments);

    const handleDeleteDepartment = (departmentName) => {
        setDepartments((prevDepartments) =>
            prevDepartments.filter(
                (department) => department !== departmentName
            )
        );
    };

    return (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {departments.map((department) => (
                <DepartmentCard
                    key={department}
                    department={department}
                    employees={employees}
                    onDelete={handleDeleteDepartment}
                />
            ))}
        </section>
    );
}