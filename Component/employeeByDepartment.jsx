
"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Dot,
} from "recharts";

const EmployeeByDepartment = ({ employees = [] }) => {

    // Group employees by Department
    const departmentData = Object.values(
        employees.reduce((acc, employee) => {

            const department = employee.company?.department;

            if (department) {
                if (!acc[department]) {
                    acc[department] = {
                        department: department,
                        members: 0,
                    };
                }

                acc[department].members += 1;
            }

            return acc;

        }, {})
    );

    return (
        <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            {/* Chart Header */}
            <div className="mb-5">

                <h2 className="text-lg font-bold text-gray-800">
                    Employees by Department
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Employee distribution across departments
                </p>

            </div>

            {/* Line Chart */}
            <div className="h-[300px] w-full">

                {departmentData.length > 0 ? (

                    <ResponsiveContainer width="100%" height="100%">

                        <LineChart
                            data={departmentData}
                            margin={{
                                top: 15,
                                right: 15,
                                left: -15,
                                bottom: 5,
                            }}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#E5E7EB"
                            />

                            <XAxis
                                dataKey="department"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: "#6B7280" }}
                            />

                            <YAxis
                                allowDecimals={false}
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 12, fill: "#6B7280" }}
                            />

                            <Tooltip
                                contentStyle={{
                                    borderRadius: "10px",
                                    border: "1px solid #E5E7EB",
                                }}
                            />

                            <Line
                                type="monotone"
                                dataKey="members"
                                name="Employees"
                                stroke="#059669"
                                strokeWidth={3}
                                dot={{
                                    r: 5,
                                    fill: "#059669",
                                    stroke: "#FFFFFF",
                                    strokeWidth: 2,
                                }}
                                activeDot={{
                                    r: 7,
                                    fill: "#047857",
                                }}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                ) : (

                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                        No department data available
                    </div>

                )}

            </div>

            {/* Total Departments */}
            <div className="mt-4 border-t border-gray-100 pt-4">

                <div className="flex items-center justify-between">

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Departments
                        </p>

                        <h3 className="mt-1 text-2xl font-bold text-emerald-700">
                            {departmentData.length}
                        </h3>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-xl">
                        🏢
                    </div>

                </div>

            </div>

        </div>
    );
};

export default EmployeeByDepartment;
