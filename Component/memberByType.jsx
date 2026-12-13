
"use client";

import React, { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const MemberByType = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch API data
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const res = await fetch("https://dummyjson.com/users");
                const data = await res.json();

                setEmployees(data.users || []);
            } catch (error) {
                console.error("Failed to fetch employees:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    // Group employees by role
    const memberData = Object.values(
        employees.reduce((acc, employee) => {
            const type = employee.role || "user";

            if (!acc[type]) {
                acc[type] = {
                    type: type.charAt(0).toUpperCase() + type.slice(1),
                    members: 0,
                };
            }

            acc[type].members += 1;

            return acc;
        }, {})
    );

    if (loading) {
        return <p className="p-5 text-gray-500">Loading members...</p>;
    }

    return (
        <div className="w-full rounded-2xl bg-white p-5 shadow-sm border border-gray-100">

            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-800">
                    Member By Type
                </h2>

                <p className="text-sm text-gray-500">
                    Distribution of members by role
                </p>
            </div>

            <div className="h-[280px] w-full">
                {memberData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={memberData}
                            margin={{
                                top: 10,
                                right: 10,
                                left: -15,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="type"
                                axisLine={false}
                                tickLine={false}
                            />

                            <YAxis
                                allowDecimals={false}
                                axisLine={false}
                                tickLine={false}
                            />

                            <Tooltip />

                            <Bar
                                dataKey="members"
                                name="Members"
                                fill="#10B981"
                                radius={[6, 6, 0, 0]}
                                barSize={55}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <p className="text-center text-gray-500">
                        No member data available
                    </p>
                )}
            </div>

            <div className="mt-4 border-t pt-4">
                <p className="text-sm text-gray-500">
                    Total Members
                </p>

                <h3 className="text-2xl font-bold text-gray-800">
                    {employees.length}
                </h3>
            </div>
        </div>
    );
};

export default MemberByType;
