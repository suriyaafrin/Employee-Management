
import Link from "next/link";

const EmployeeDetails = ({ employee }) => {
    if (!employee) return null;

    return (
        <div className="min-h-screen bg-[#F0FDF4] p-5 sm:p-8">

            <div className="mx-auto max-w-6xl space-y-6">

                {/* Back Button */}
                <Link
                    href="/employee"
                    className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:text-emerald-900"
                >
                    ← Back to Employees
                </Link>

                {/* Employee Profile */}
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <div className="flex flex-col items-center gap-5 break-words text-center sm:flex-row sm:text-left">

                        <img
                            src={employee.image}
                            alt={employee.firstName}
                            className="h-28 w-28 rounded-full border-4 border-emerald-100 object-cover"
                        />

                        <div className="text-center sm:text-left">
                            <h1 className="text-2xl font-bold text-gray-800">
                                {employee.firstName} {employee.lastName}
                            </h1>

                            <p className="mt-1 text-gray-500">
                                {employee.company?.title || "Employee"}
                            </p>

                            <p className="mt-2 text-sm font-medium text-emerald-600">
                                Employee ID: {employee.id}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Personal Details */}
                <DetailsSection title="Personal Information">
                    <Detail label="First Name" value={employee.firstName} />
                    <Detail label="Last Name" value={employee.lastName} />
                    <Detail label="Maiden Name" value={employee.maidenName} />
                    <Detail label="Age" value={employee.age} />
                    <Detail label="Gender" value={employee.gender} />
                    <Detail label="Date of Birth" value={employee.birthDate} />
                    <Detail label="Blood Group" value={employee.bloodGroup} />
                    <Detail label="Height" value={employee.height ? `${employee.height} cm` : null} />
                    <Detail label="Weight" value={employee.weight ? `${employee.weight} kg` : null} />
                </DetailsSection>

                {/* Contact Details */}
                <DetailsSection title="Contact Information">
                    <Detail label="Email" value={employee.email} />
                    <Detail label="Phone" value={employee.phone} />
                    <Detail label="Username" value={employee.username} />
                </DetailsSection>

                {/* Address Details */}
                <DetailsSection title="Address Information">
                    <Detail label="Street Address" value={employee.address?.address} />
                    <Detail label="City" value={employee.address?.city} />
                    <Detail label="State" value={employee.address?.state} />
                    <Detail label="State Code" value={employee.address?.stateCode} />
                    <Detail label="Postal Code" value={employee.address?.postalCode} />
                    <Detail label="Country" value={employee.address?.country} />
                </DetailsSection>

                {/* Job Details */}
                <DetailsSection title="Job Information">
                    <Detail label="Company" value={employee.company?.name} />
                    <Detail label="Department" value={employee.company?.department} />
                    <Detail label="Job Title" value={employee.company?.title} />
                    <Detail label="Role" value={employee.role} />
                    <Detail label="University" value={employee.university} />
                </DetailsSection>

                {/* Other Details */}
                <DetailsSection title="Additional Information">
                    <Detail label="Eye Color" value={employee.eyeColor} />
                    <Detail label="Hair Color" value={employee.hair?.color} />
                    <Detail label="Hair Type" value={employee.hair?.type} />
                </DetailsSection>

            </div>
        </div>
    );
};

function DetailsSection({ title, children }) {
    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 border-b border-gray-100 pb-3 text-lg font-bold text-gray-800">
                {title}
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {children}
            </div>
        </section>
    );
}

function Detail({ label, value }) {
    return (
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="mt-1 break-words font-semibold text-gray-800">
                {value || "N/A"}
            </p>
        </div>
    );
}

export default EmployeeDetails;
