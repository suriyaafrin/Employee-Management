
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AddEmployeeForm from "./addEmployeeForm";
import { useEmployeeSearch } from "./employeeSearchContext";

const EmployeeCard = ({ employees = [] }) => {
    const [employeeList, setEmployeeList] = useState(employees);

    const {
        searchValue,
        setEmployees,
    } = useEmployeeSearch();

    const router = useRouter();

    // Send employee list to Context for Navbar suggestions
    useEffect(() => {
        setEmployees(employeeList);
    }, [employeeList, setEmployees]);

    // Search employees
    const search = (searchValue || "").trim().toLowerCase();

    const filteredEmployees = employeeList.filter((employee) => {
        const fullName =
            `${employee.firstName || ""} ${employee.lastName || ""}`.toLowerCase();

        return (
            !search ||
            fullName.includes(search) ||
            employee.email?.toLowerCase().includes(search) ||
            employee.phone?.toLowerCase().includes(search) ||
            employee.gender?.toLowerCase().includes(search) ||
            String(employee.age || "").includes(search) ||
            employee.company?.department?.toLowerCase().includes(search) ||
            employee.company?.name?.toLowerCase().includes(search) ||
            employee.company?.title?.toLowerCase().includes(search) ||
            employee.role?.toLowerCase().includes(search) ||
            String(employee.id || "").includes(search)
        );
    });

    // Add employee
    const handleAddEmployee = (newEmployee) => {
        setEmployeeList((prev) => [
            ...prev,
            newEmployee,
        ]);
    };

    // Delete employee
    const handleDeleteEmployee = (employeeId) => {
        setEmployeeList((prev) =>
            prev.filter((employee) => employee.id !== employeeId)
        );
    };

    // Employee details
    const handleEmployeeClick = (employee) => {
        if (!employee.id) return;

        router.push(`/employee/${employee.id}`);
    };

    return (
        <div className="w-full rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            {/* Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        All Employees
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Complete employee information
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <span className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
                        Showing: {filteredEmployees.length} / {employeeList.length}
                    </span>

                    <AddEmployeeForm onAdd={handleAddEmployee} />

                </div>
            </div>

            {/* Employee Table */}
            <div className="w-full overflow-x-auto">

                <table className="w-full min-w-[1100px] border-collapse text-left">

                    {/* Table Header */}
                    <thead>
                    <tr className="border-b border-gray-200 bg-gray-50">

                        {[
                            "Employee",
                            "Email",
                            "Phone",
                            "Gender",
                            "Age",
                            "Department",
                            "Company",
                            "Role",
                            "Action",
                        ].map((heading) => (
                            <th
                                key={heading}
                                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500"
                            >
                                {heading}
                            </th>
                        ))}

                    </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>

                    {filteredEmployees.length > 0 ? (

                        filteredEmployees.map((employee, index) => (

                            <tr
                                key={employee.id ?? `new-${index}`}
                                onClick={() => handleEmployeeClick(employee)}
                                className="cursor-pointer border-b border-gray-100 transition hover:bg-emerald-50"
                            >

                                {/* Employee */}
                                <td className="px-4 py-4">

                                    <div className="flex items-center gap-3">

                                        {employee.image ? (
                                            <img
                                                src={employee.image}
                                                alt={`${employee.firstName} ${employee.lastName}`}
                                                className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                                                {employee.firstName?.[0]}
                                                {employee.lastName?.[0]}
                                            </div>
                                        )}

                                        <div>
                                            <p className="whitespace-nowrap text-sm font-semibold text-gray-800">
                                                {employee.firstName} {employee.lastName}
                                            </p>

                                            <p className="text-xs text-gray-400">
                                                ID: {employee.id ?? "New"}
                                            </p>
                                        </div>

                                    </div>
                                </td>

                                {/* Email */}
                                <td className="px-4 py-4 text-sm text-gray-600">
                                    {employee.email}
                                </td>

                                {/* Phone */}
                                <td className="px-4 py-4 text-sm text-gray-600">
                                    {employee.phone}
                                </td>

                                {/* Gender */}
                                <td className="px-4 py-4 text-sm capitalize text-gray-600">
                                    {employee.gender}
                                </td>

                                {/* Age */}
                                <td className="px-4 py-4 text-sm text-gray-600">
                                    {employee.age}
                                </td>

                                {/* Department */}
                                <td className="px-4 py-4 text-sm text-gray-600">
                                    {employee.company?.department || "N/A"}
                                </td>

                                {/* Company */}
                                <td className="px-4 py-4 text-sm text-gray-600">
                                    {employee.company?.name || "N/A"}
                                </td>

                                {/* Role */}
                                <td className="px-4 py-4">
                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium capitalize text-emerald-700">
                                        {employee.role || "N/A"}
                                    </span>
                                </td>

                                {/* Delete */}
                                <td className="px-4 py-4">

                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDeleteEmployee(employee.id);
                                        }}
                                        className="rounded-lg bg-gradient-to-r from-red-500 to-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:from-red-600 hover:to-rose-700 active:scale-95"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))

                    ) : (

                        <tr>
                            <td
                                colSpan={9}
                                className="px-4 py-10 text-center text-sm text-gray-400"
                            >
                                {search
                                    ? `No employees found for "${searchValue}"`
                                    : "No employees found"}
                            </td>
                        </tr>

                    )}

                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeCard;
