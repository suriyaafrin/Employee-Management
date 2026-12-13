import { Suspense } from "react";
import { getEmployees } from "../../lib/api";

import EmployeeByGender from "../../Component/employeeByGender";
import MemberByType from "../../Component/memberByType";
import EmployeeByDepartment from "../../Component/employeeByDepartment";
import EmployeeByUniversity from "../../Component/employeeByUniversity";

async function DashboardContent() {

    const employees = await getEmployees();

    return (
        <div className="p-6">

            {/* তোমার আগের Dashboard content এখানে রাখবে */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <EmployeeByGender employees={employees} />

                <MemberByType employees={employees} />

                <EmployeeByDepartment employees={employees} />

                <EmployeeByUniversity employees={employees} />

            </div>

        </div>
    );
}

export default function Dashboard() {
    return (
        <Suspense
            fallback={
                <div className="flex justify-center items-center min-h-96">
                    <p className="text-emerald-600 font-semibold">
                        Loading Dashboard...
                    </p>
                </div>
            }
        >
            <DashboardContent />
        </Suspense>
    );
}