
"use client";

import { useEffect } from "react";
import { useEmployeeStore } from "../store/employeeStore";

import EmployeeByGender from "../../Component/employeeByGender";
import MemberByType from "../../Component/memberByType";
import EmployeeByDepartment from "../../Component/employeeByDepartment";
import EmployeeByUniversity from "../../Component/employeeByUniversity";

function Dashboard() {
    const employees = useEmployeeStore((state) => state.employees);
    const loading = useEmployeeStore((state) => state.loading);
    const loadEmployees = useEmployeeStore((state) => state.loadEmployees);

    useEffect(() => {
        loadEmployees();
    }, [loadEmployees]);

    // Summary Card calculations
    const totalEmployees = employees.length;

    const adminUsers = employees.filter(
        (employee) => employee.role === "admin"
    ).length;

    const moderatorUsers = employees.filter(
        (employee) => employee.role === "moderator"
    ).length;

    const departments = new Set(
        employees
            .map((employee) => employee.department || employee.company?.department)
            .filter(Boolean)
    ).size;

    const summaryCards = [
        {
            title: "Total Employees",
            count: totalEmployees,
            description: "Total registered employees",
            icon: "👥",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            title: "Admin Users",
            count: adminUsers,
            description: "Total admin users",
            icon: "🛡️",
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
        },
        {
            title: "Moderator Users",
            count: moderatorUsers,
            description: "Total moderator users",
            icon: "⭐",
            iconBg: "bg-amber-100",
            iconColor: "text-amber-600",
        },
        {
            title: "Departments",
            count: departments,
            description: "Total unique departments",
            icon: "🏢",
            iconBg: "bg-emerald-100",
            iconColor: "text-emerald-600",
        },
    ];

    if (loading && employees.length === 0) {
        return (
            <div className="flex min-h-96 items-center justify-center">
                <p className="font-semibold text-emerald-600">
                    Loading Dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F0FDF4] p-4 sm:p-6">

            {/* Summary Cards */}
            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {summaryCards.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-gray-800">
                                    {card.count}
                                </h2>

                                <p className="mt-2 text-xs text-gray-400">
                                    {card.description}
                                </p>
                            </div>

                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-lg text-xl ${card.iconBg} ${card.iconColor}`}
                            >
                                {card.icon}
                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* Dashboard Charts */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 *:min-w-0">

                <EmployeeByGender employees={employees} />

                <MemberByType employees={employees} />

                <EmployeeByDepartment employees={employees} />

                <EmployeeByUniversity employees={employees} />

            </div>

        </div>
    );
}

export default Dashboard;
