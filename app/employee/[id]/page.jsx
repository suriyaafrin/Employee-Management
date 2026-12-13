
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getEmployeeById } from "../../../lib/api";
import EmployeeDetails from "../../../Component/employeeDetails";

async function EmployeeData({ id }) {
    const employee = await getEmployeeById(id);

    if (!employee) {
        notFound();
    }

    return <EmployeeDetails employee={employee} />;
}

export default async function EmployeeDetailsPage({ params }) {
    const { id } = await params;

    return (
        <Suspense
            fallback={
                <div className="p-10 text-center text-emerald-700">
                    Loading employee details...
                </div>
            }
        >
            <EmployeeData id={id} />
        </Suspense>
    );
}
