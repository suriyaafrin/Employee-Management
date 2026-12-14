
"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

export default function AddDepartmentButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [departmentName, setDepartmentName] = useState("");
    const [employeeCount, setEmployeeCount] = useState("");

    const handleAddDepartment = (e) => {
        e.preventDefault();

        if (!departmentName.trim() || !employeeCount) return;

        console.log("New Department:", {
            name: departmentName,
            employees: employeeCount,
        });

        setDepartmentName("");
        setEmployeeCount("");
        setIsOpen(false);
    };

    return (
        <>
            {/* Add Department Button */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
                <Plus size={18} />
                Add Department
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 sm:p-6 shadow-xl">

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">
                                    Add Department
                                </h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Enter department information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Department Form */}
                        <form onSubmit={handleAddDepartment}>
                            {/* Department Name */}
                            <div className="mb-5">
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Department Name
                                </label>

                                <input
                                    type="text"
                                    value={departmentName}
                                    onChange={(e) =>
                                        setDepartmentName(e.target.value)
                                    }
                                    placeholder="Enter department name"
                                    required
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            {/* Employee Number */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Number of Employees
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    value={employeeCount}
                                    onChange={(e) =>
                                        setEmployeeCount(e.target.value)
                                    }
                                    placeholder="Enter number of employees"
                                    required
                                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            {/* Modal Actions */}
                            <div className="mt-7 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                                >
                                    Add Department
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
