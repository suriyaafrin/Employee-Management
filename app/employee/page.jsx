import { Suspense } from "react";
import { getEmployees } from "../../lib/api";
import EmployeeCard from "../../Component/employeeCard";

async function EmployeeList() {
    let employees = [];

    try {
        employees = await getEmployees();
    } catch (error) {
        console.error("Employee API Error:", error);
    }

    if (employees.length === 0) {
        return (
            <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
                <p className="font-semibold text-gray-700">
                    No Employee Data Found
                </p>
                <p className="mt-2 text-sm text-gray-400">
                    Please check your API connection.
                </p>
            </div>
        );
    }

    return <EmployeeCard employees={employees} />;
}

const Page = () => {
    return (
        <main className="min-h-screen w-full bg-[#F0FDF4] p-5 sm:p-8">
            <div className="w-full space-y-6">
                <div>
                    <p className="text-sm font-semibold tracking-wider text-emerald-600">
                        TEAM MANAGEMENT
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-gray-800">
                        Employees
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        View and manage all employee information.
                    </p>
                </div>

                <Suspense
                    fallback={
                        <p className="p-10 text-center text-gray-500">
                            Loading employees...
                        </p>
                    }
                >
                    <EmployeeList />
                </Suspense>
            </div>
        </main>
    );
};

export default Page;