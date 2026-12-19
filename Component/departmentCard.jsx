
"use client";

import {
    Code2,
    Headset,
    FlaskConical,
    Users,
    ChartNoAxesCombined,
    Megaphone,
    Calculator,
    BriefcaseBusiness,
    ArrowUpRight,
} from "lucide-react";

import { useEmployeeStore } from "../app/store/employeeStore";
import DeleteDeptButton from "./deleteDeptButton";

const departmentIcons = {
    Engineering: Code2,
    Support: Headset,
    "Research and Development": FlaskConical,
    "Human Resources": Users,
    "Product Management": ChartNoAxesCombined,
    Marketing: Megaphone,
    Accounting: Calculator,
    Services: BriefcaseBusiness,
};

const departmentColors = {
    Engineering: {
        icon: "bg-blue-100 text-blue-600",
        card: "from-blue-50/80 to-white",
        count: "bg-blue-50 text-blue-700",
        accent: "bg-blue-500",
    },
    Support: {
        icon: "bg-cyan-100 text-cyan-600",
        card: "from-cyan-50/80 to-white",
        count: "bg-cyan-50 text-cyan-700",
        accent: "bg-cyan-500",
    },
    "Research and Development": {
        icon: "bg-violet-100 text-violet-600",
        card: "from-violet-50/80 to-white",
        count: "bg-violet-50 text-violet-700",
        accent: "bg-violet-500",
    },
    "Human Resources": {
        icon: "bg-emerald-100 text-emerald-600",
        card: "from-emerald-50/80 to-white",
        count: "bg-emerald-50 text-emerald-700",
        accent: "bg-emerald-500",
    },
    "Product Management": {
        icon: "bg-amber-100 text-amber-600",
        card: "from-amber-50/80 to-white",
        count: "bg-amber-50 text-amber-700",
        accent: "bg-amber-500",
    },
    Marketing: {
        icon: "bg-pink-100 text-pink-600",
        card: "from-pink-50/80 to-white",
        count: "bg-pink-50 text-pink-700",
        accent: "bg-pink-500",
    },
    Accounting: {
        icon: "bg-teal-100 text-teal-600",
        card: "from-teal-50/80 to-white",
        count: "bg-teal-50 text-teal-700",
        accent: "bg-teal-500",
    },
    Services: {
        icon: "bg-orange-100 text-orange-600",
        card: "from-orange-50/80 to-white",
        count: "bg-orange-50 text-orange-700",
        accent: "bg-orange-500",
    },
};

export default function DepartmentCard({
                                           department = "",
                                           onDelete = () => {},
                                       }) {
    // Zustand Store থেকে Employee list নেওয়া
    const employees = useEmployeeStore(
        (state) => state.employees
    );

    // এই Department-এর Employee count করা
    const totalEmployees = employees.filter(
        (employee) =>
            (employee.company?.department || employee.department) === department
    ).length;

    const Icon = departmentIcons[department] || Users;

    const color = departmentColors[department] || {
        icon: "bg-gray-100 text-gray-600",
        card: "from-gray-50 to-white",
        count: "bg-gray-100 text-gray-700",
        accent: "bg-gray-500",
    };

    // Department-এর short name তৈরি করা
    const shortName = department
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0].toUpperCase())
        .join("");

    return (
        <div className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br ${color.card} p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}>

            {/* Top Accent */}
            <div className={`absolute left-0 top-0 h-1 w-full ${color.accent}`} />

            {/* Card Header */}
            <div className="flex items-start justify-between">

                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color.icon} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={26} strokeWidth={1.8} />
                </div>

                <div className="flex items-center gap-2">

                    <span className={`rounded-lg px-3 py-1.5 text-xs font-bold ${color.count}`}>
                        {shortName}
                    </span>

                    <DeleteDeptButton
                        id={department}
                        onDelete={onDelete}
                    />

                </div>
            </div>

            {/* Department Name */}
            <div className="mt-6">
                <h3 className="text-lg font-bold text-gray-800">
                    {department}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                    Department
                </p>
            </div>

            {/* Employee Count */}
            <div className="mt-5 flex items-center justify-between border-t border-gray-200/70 pt-4">

                <div>
                    <p className="text-xs font-medium text-gray-500">
                        Total Employees
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-gray-800">
                        {totalEmployees}
                    </h2>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color.icon} transition-all duration-300 group-hover:rotate-6`}>
                    <ArrowUpRight size={21} />
                </div>

            </div>

        </div>
    );
}
