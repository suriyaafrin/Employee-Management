
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getEmployeeById } from "../../../lib/api";
import EmployeeDetails from "../../../Component/employeeDetails";

async function EmployeeData({ params }) {
    const { id } = await params;

    const employee = await getEmployeeById(id);

    if (!employee) {
        notFound();
    }

    return <EmployeeDetails employee={employee} />;
}

export default function EmployeeDetailsPage({ params }) {
    return (
        <Suspense
            fallback={
                <div className="p-10 text-center text-emerald-700">
                    Loading employee details...
                </div>
            }
        >
            <EmployeeData params={params} />
        </Suspense>
    );
}
