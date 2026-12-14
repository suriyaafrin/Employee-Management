
"use client";

import { useSyncExternalStore } from "react";
import {
    Bar,
    BarChart,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

const series = [
    { key: "employees", label: "Employees", color: "#059669" },
];

function CustomLegend() {
    return (
        <ul className="m-0 list-none p-0 text-xs">
            {series.map((s) => (
                <li
                    key={s.key}
                    className="mb-2 flex items-center gap-2"
                >
                    <span
                        className="h-2.5 w-2.5 shrink-0"
                        style={{ background: s.color }}
                    />
                    <span className="text-gray-700">
                        {s.label}
                    </span>
                </li>
            ))}
        </ul>
    );
}

const subscribe = (notify) => {
    const query = window.matchMedia("(max-width: 639px)");
    query.addEventListener("change", notify);
    return () => query.removeEventListener("change", notify);
};

const EmployeeByUniversity = ({ employees = [] }) => {
    const isMobile = useSyncExternalStore(
        subscribe,
        () => window.matchMedia("(max-width: 639px)").matches,
        () => false
    );

    // Group employees by university
    const universityData = Object.values(
        employees.reduce((acc, employee) => {
            const university = employee.university;

            if (university) {
                if (!acc[university]) {
                    acc[university] = {
                        university,
                        employees: 0,
                    };
                }

                acc[university].employees += 1;
            }

            return acc;
        }, {})
    ).sort((a, b) => b.employees - a.employees);

    const axisStyle = { stroke: "#868686" };
    const tickStyle = { fill: "#374151", fontSize: 11 };

    // Short university names (3 words)
    const formatUniversityName = (name) => {
        return name
            .trim()
            .split(/\s+/)
            .map((word) => word[0].toUpperCase())
            .join("");
    };

    return (
        <div className="w-full rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

            {/* Header */}
            <div className="mb-3">
                <h2 className="text-base font-bold text-gray-800">
                    Employees by University
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                    Employee distribution by university
                </p>
            </div>

            {universityData.length > 0 ? (

                <ResponsiveContainer
                    width="100%"
                    height={isMobile ? 420 : 320}
                >
                    <BarChart
                        data={universityData}
                        layout="vertical"
                        barGap={0}
                        barCategoryGap="28%"
                        margin={{
                            top: 0,
                            right: 5,
                            bottom: 0,
                            left: 0,
                        }}
                    >

                        <XAxis
                            type="number"
                            allowDecimals={false}
                            axisLine={axisStyle}
                            tickLine={axisStyle}
                            tick={tickStyle}
                        />

                        <YAxis
                            type="category"
                            dataKey="university"
                            width={isMobile ? 80 : 110}
                            interval={0}
                            axisLine={axisStyle}
                            tickLine={false}
                            tick={tickStyle}
                            tickFormatter={formatUniversityName}
                        />

                        <Tooltip
                            cursor={{ fill: "rgba(0,0,0,0.05)" }}
                            formatter={(value) => [
                                value,
                                "Employees",
                            ]}
                        />

                        <Legend
                            layout="vertical"
                            align={isMobile ? "center" : "right"}
                            verticalAlign={isMobile ? "bottom" : "middle"}
                            width={isMobile ? undefined : 80}
                            content={<CustomLegend />}
                        />

                        {series.map((s) => (
                            <Bar
                                key={s.key}
                                dataKey={s.key}
                                name={s.label}
                                fill={s.color}
                                isAnimationActive={false}
                            />
                        ))}

                    </BarChart>
                </ResponsiveContainer>

            ) : (

                <div className="flex h-[200px] items-center justify-center text-sm text-gray-400">
                    No university data available
                </div>

            )}

            {/* Summary */}
            <div className="mt-3 border-t border-gray-100 pt-3">

                <p className="text-xs text-gray-500">
                    Total Universities
                </p>

                <h3 className="mt-1 text-xl font-bold text-emerald-700">
                    {universityData.length}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                    Total Employees: {employees.length}
                </p>

            </div>

        </div>
    );
};

export default EmployeeByUniversity;
