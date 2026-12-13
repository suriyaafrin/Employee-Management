import { getEmployeeById } from "../lib/api";

import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    CalendarDays,
    BriefcaseBusiness,
    Building2,
    CreditCard,
    GraduationCap,
    Globe,
    User,
    HeartPulse,
    Laptop,
    ShieldCheck,
} from "lucide-react";

const HrProfile = async () => {

    // DummyJSON API থেকে user information আনা
    const employee = await getEmployeeById(1);

    if (!employee) {
        return (
            <div className="p-8 text-center text-red-500">
                Profile not found!
            </div>
        );
    }

    const fullName = `${employee.firstName} ${employee.lastName}`;

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">
                    HR Profile
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    View your personal and professional information.
                </p>
            </div>

            {/* Profile Header */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">

                <div className="h-36 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600"></div>

                <div className="px-6 pb-6">

                    <div className="flex flex-col sm:flex-row sm:items-end gap-5 -mt-14">

                        <img
                            src={employee.image}
                            alt={fullName}
                            className="w-28 h-28 rounded-2xl border-4 border-white shadow-md bg-white"
                        />

                        <div className="flex-1 pt-2">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {fullName}
                            </h2>

                            <p className="text-gray-500 text-sm mt-1">
                                @{employee.username}
                            </p>

                            <p className="text-emerald-600 text-sm font-semibold mt-1 capitalize">
                                {employee.role}
                            </p>
                        </div>

                        <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-semibold">
                            Employee ID: {employee.id}
                        </div>

                    </div>
                </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Personal Information */}
                <Section
                    title="Personal Information"
                    icon={<UserRound size={21} />}
                    color="emerald"
                >
                    <Info label="First Name" value={employee.firstName} />
                    <Info label="Last Name" value={employee.lastName} />
                    <Info label="Maiden Name" value={employee.maidenName} />
                    <Info label="Age" value={employee.age} />
                    <Info label="Gender" value={employee.gender} />
                    <Info label="Date of Birth" value={employee.birthDate} />
                    <Info label="Blood Group" value={employee.bloodGroup} />
                    <Info label="Height" value={`${employee.height} cm`} />
                    <Info label="Weight" value={`${employee.weight} kg`} />
                    <Info label="Eye Color" value={employee.eyeColor} />
                    <Info
                        label="Hair"
                        value={`${employee.hair?.color || ""} ${employee.hair?.type || ""}`}
                    />
                </Section>

                {/* Contact Information */}
                <Section
                    title="Contact Information"
                    icon={<Mail size={21} />}
                    color="blue"
                >
                    <Info label="Email" value={employee.email} />
                    <Info label="Phone" value={employee.phone} />
                    <Info label="Username" value={employee.username} />
                    <Info label="IP Address" value={employee.ip} />
                    <Info label="MAC Address" value={employee.macAddress} />
                    <Info
                        label="Address"
                        value={employee.address?.address}
                    />
                    <Info label="City" value={employee.address?.city} />
                    <Info label="State" value={employee.address?.state} />
                    <Info label="State Code" value={employee.address?.stateCode} />
                    <Info label="Postal Code" value={employee.address?.postalCode} />
                    <Info label="Country" value={employee.address?.country} />
                    <Info
                        label="Coordinates"
                        value={
                            employee.address?.coordinates
                                ? `${employee.address.coordinates.lat}, ${employee.address.coordinates.lng}`
                                : null
                        }
                    />
                </Section>

                {/* Company Information */}
                <Section
                    title="Company Information"
                    icon={<Building2 size={21} />}
                    color="purple"
                >
                    <Info label="Company" value={employee.company?.name} />
                    <Info label="Department" value={employee.company?.department} />
                    <Info label="Designation" value={employee.company?.title} />
                    <Info label="Office Address" value={employee.company?.address?.address} />
                    <Info label="Office City" value={employee.company?.address?.city} />
                    <Info label="Office State" value={employee.company?.address?.state} />
                    <Info label="Office Country" value={employee.company?.address?.country} />
                    <Info label="Office Postal Code" value={employee.company?.address?.postalCode} />
                </Section>

                {/* Education Information */}
                <Section
                    title="Education Information"
                    icon={<GraduationCap size={21} />}
                    color="orange"
                >
                    <Info label="University" value={employee.university} />
                </Section>

                {/* Bank Information */}
                <Section
                    title="Bank Information"
                    icon={<CreditCard size={21} />}
                    color="pink"
                >
                    <Info label="Card Type" value={employee.bank?.cardType} />
                    <Info label="Card Expiry" value={employee.bank?.cardExpire} />
                    <Info label="Currency" value={employee.bank?.currency} />
                </Section>

                {/* System Information */}
                <Section
                    title="System Information"
                    icon={<Laptop size={21} />}
                    color="cyan"
                >
                    <Info label="User Agent" value={employee.userAgent} />
                    <Info label="Role" value={employee.role} />
                </Section>

                {/* Other Information */}
                <Section
                    title="Other Information"
                    icon={<Globe size={21} />}
                    color="teal"
                >
                    <Info label="EIN" value="Hidden for privacy" />
                    <Info label="SSN" value="Hidden for privacy" />
                    <Info label="Crypto Coin" value={employee.crypto?.coin} />
                    <Info label="Crypto Wallet" value={employee.crypto?.wallet} />
                    <Info label="Crypto Network" value={employee.crypto?.network} />
                </Section>

            </div>
        </div>
    );
};


// Reusable Section Component
function Section({ title, icon, color, children }) {

    const colors = {
        emerald: "bg-emerald-100 text-emerald-600",
        blue: "bg-blue-100 text-blue-600",
        purple: "bg-purple-100 text-purple-600",
        orange: "bg-orange-100 text-orange-600",
        pink: "bg-pink-100 text-pink-600",
        cyan: "bg-cyan-100 text-cyan-600",
        teal: "bg-teal-100 text-teal-600",
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

            <div className="flex items-center gap-3 mb-6">

                <div className={`p-2.5 rounded-xl ${colors[color]}`}>
                    {icon}
                </div>

                <h3 className="text-lg font-bold text-gray-800">
                    {title}
                </h3>

            </div>

            <div className="space-y-5">
                {children}
            </div>

        </div>
    );
}


// Reusable Information Row
function Info({ label, value }) {

    return (
        <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4 border-b border-gray-50 pb-3 last:border-0">

            <p className="text-xs text-gray-400 sm:w-36 shrink-0">
                {label}
            </p>

            <p className="text-sm font-semibold text-gray-700 break-words">
                {value !== null && value !== undefined && value !== ""
                    ? String(value)
                    : "Not available"}
            </p>

        </div>
    );
}

export default HrProfile;