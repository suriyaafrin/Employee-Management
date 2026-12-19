
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fetchAndSyncEmployees } from "../../lib/employeeStorage";

export const useEmployeeStore = create(
    persist(
        (set, get) => ({
            employees: [],

            loading: false,

            // API থেকে Employee load করা
            loadEmployees: async () => {
                const currentEmployees = get().employees;

                // Employee list আগে থেকেই থাকলে API call করার প্রয়োজন নেই
                const needsRefresh = currentEmployees.some(
                    (emp) => !emp.role
                );

                if (currentEmployees.length > 0 && !needsRefresh) {
                    return;
                }

                set({ loading: true });

                try {
                    const apiEmployees = await fetchAndSyncEmployees({
                        forceRefresh: true,
                    });

                    // API data এবং আগের employee data merge করা
                    const mergedEmployees = apiEmployees.map((apiEmployee) => {
                        const existingEmployee = currentEmployees.find(
                            (emp) => String(emp.id) === String(apiEmployee.id)
                        );

                        return {
                            ...apiEmployee,
                            ...existingEmployee,

                            // API-এর সব original information preserve করা
                            // Existing custom employee changes-ও রাখা
                            role:
                                existingEmployee?.role ||
                                apiEmployee.role ||
                                "user",
                        };
                    });

                    // API-তে নেই এমন manually added employees রাখা
                    const customEmployees = currentEmployees.filter(
                        (emp) =>
                            !apiEmployees.some(
                                (apiEmp) =>
                                    String(apiEmp.id) === String(emp.id)
                            )
                    );

                    set({
                        employees: [
                            ...customEmployees,
                            ...mergedEmployees,
                        ],
                    });

                } catch (error) {
                    console.error("Employee Load Error:", error);
                } finally {
                    set({ loading: false });
                }
            },

            // API  Employee data  Reset
            resetEmployees: async () => {
                set({ loading: true });

                try {
                    const employees = await fetchAndSyncEmployees({
                        forceRefresh: true,
                    });

                    // Fresh API data দিয়ে আগের employee list replace করা
                    set({ employees });

                    return true;

                } catch (error) {
                    console.error("Employee Reset Error:", error);
                    return false;

                } finally {
                    set({ loading: false });
                }
            },

            // নতুন Employee add করা
            addEmployee: (payload) => {
                const employees = get().employees;

                const maxId = employees.reduce(
                    (max, emp) =>
                        Math.max(max, Number(emp.id) || 0),
                    0
                );

                const totalLeaves = Number(payload.totalLeaves ?? 20);
                const usedLeaves = Number(payload.usedLeaves ?? 0);

                const newEmployee = {
                    ...payload,

                    id: maxId + 1,

                    name: (payload.name || "").trim(),
                    email: (payload.email || "").trim(),
                    phone: (payload.phone || "").trim(),

                    age: Number(payload.age) || 0,
                    salary: Number(payload.salary) || 0,

                    department: payload.department || "Unassigned",
                    designation: payload.designation || "Team Member",
                    role: payload.role || "user",

                    // Address
                    address: {
                        ...payload.address,
                        address: payload.address?.address || "",
                        city: payload.address?.city || "",
                        state: payload.address?.state || "",
                        stateCode: payload.address?.stateCode || "",
                        postalCode: payload.address?.postalCode || "",
                        country: payload.address?.country || "",
                    },

                    // Attendance
                    attendance: {
                        presentDays: 0,
                        absentDays: 0,
                        lateDays: 0,
                    },

                    // Leave
                    leave: {
                        totalLeaves,
                        usedLeaves,
                        remainingLeaves: Math.max(
                            0,
                            totalLeaves - usedLeaves
                        ),
                    },

                    // Performance
                    performance: {
                        score: 0,
                        rating: "Not Rated",
                    },

                    joiningDate:
                        payload.joiningDate ||
                        new Date().toISOString().slice(0, 10),

                    employmentStatus:
                        payload.employmentStatus || "active",

                    employmentType:
                        payload.employmentType || "Full-time",

                    workMode:
                        payload.workMode || "On-site",
                };

                set({
                    employees: [newEmployee, ...employees],
                });

                return newEmployee;
            },


            updateEmployee: (id, updates) => {
                set((state) => ({
                    employees: state.employees.map((emp) => {
                        if (String(emp.id) !== String(id)) {
                            return emp;
                        }

                        // Updated Leave Information
                        const updatedLeave = updates.leave
                            ? { ...emp.leave, ...updates.leave }
                            : emp.leave;

                        if (updatedLeave) {
                            updatedLeave.remainingLeaves = Math.max(
                                0,
                                updatedLeave.totalLeaves -
                                updatedLeave.usedLeaves
                            );
                        }

                        return {
                            ...emp,
                            ...updates,

                            // Nested objects update
                            address: updates.address
                                ? { ...emp.address, ...updates.address }
                                : emp.address,

                            attendance: updates.attendance
                                ? { ...emp.attendance, ...updates.attendance }
                                : emp.attendance,

                            leave: updatedLeave,

                            performance: updates.performance
                                ? {
                                    ...emp.performance,
                                    ...updates.performance,
                                }
                                : emp.performance,

                            // Original ID preserve করা
                            id: emp.id,
                        };
                    }),
                }));
            },

            // Employee delete
            deleteEmployee: (id) => {
                set((state) => ({
                    employees: state.employees.filter(
                        (emp) => String(emp.id) !== String(id)
                    ),
                }));
            },

            //  Employee list set
            setEmployees: (employees) => {
                set({ employees });
            },
        }),

        {
            name: "ems_employee_store",
        }
    )
);
