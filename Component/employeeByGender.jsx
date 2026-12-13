
"use client";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const EmployeeByGender = ({ employees = [] }) => {

    const maleCount = employees.filter(
        (employee) => employee.gender?.toLowerCase() === "male"
    ).length;

    const femaleCount = employees.filter(
        (employee) => employee.gender?.toLowerCase() === "female"
    ).length;

    const data = [
        {
            name: "Male",
            value: maleCount,
        },
        {
            name: "Female",
            value: femaleCount,
        },
    ];

    // Green + Mint Colors
    const COLORS = ["#059669", "#6EE7B7"];

    return (
        <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-800">
                    Employees by Gender
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Gender distribution of employees
                </p>
            </div>

            <div className="h-[280px] w-full">

                <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={100}
                            paddingAngle={4}
                            dataKey="value"
                            nameKey="name"
                        >

                            {data.map((entry, index) => (
                                <Cell
                                    key={entry.name}
                                    fill={COLORS[index]}
                                />
                            ))}

                        </Pie>

                        <Tooltip />

                        <Legend
                            verticalAlign="bottom"
                            iconType="circle"
                        />

                    </PieChart>

                </ResponsiveContainer>

            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">

                <div className="rounded-lg bg-emerald-700 p-3">
                    <p className="text-sm text-white">
                        Male
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-white">
                        {maleCount}
                    </h3>
                </div>

                <div className="rounded-lg bg-green-100 p-3">
                    <p className="text-sm text-gray-500">
                        Female
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-green-700">
                        {femaleCount}
                    </h3>
                </div>

            </div>

        </div>
    );
};

export default EmployeeByGender;
