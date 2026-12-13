
import { getEmployees } from "../../lib/api";
import DepartmentCard from "../../Component/departmentCard";
import AddDepartmentButton from "../../Component/addDepartmentButton";

export default async function Page() {
    const employees = await getEmployees();

    // API থেকে Unique Department বের করা
    const departments = [
        ...new Set(
            employees
                .map((employee) => employee.company?.department)
                .filter(Boolean)
        ),
    ];

    return (
        <main className="min-h-screen w-full bg-[#F0FDF4] p-5 text-gray-800 sm:p-8">

            {/* Page Header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold tracking-wider text-emerald-600">
                        TEAM MANAGEMENT
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-gray-800">
                        Departments
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage and explore all company departments.
                    </p>
                </div>

                {/* Add Department Button with Modal */}
                <AddDepartmentButton />
            </div>

            {/* Department Cards */}
            {departments.length > 0 ? (
                <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {departments.map((department) => (
                        <DepartmentCard
                            key={department}
                            department={department}
                            employees={employees}
                        />
                    ))}
                </section>
            ) : (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                    <p className="text-gray-500">
                        No departments found.
                    </p>
                </div>
            )}

        </main>
    );
}
