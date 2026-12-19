
"use client";

import { useEffect } from "react";

import { useEmployeeStore } from "../app/store/employeeStore";

import {
    UserRound,
    Mail,
    Building2,
    CreditCard,
    GraduationCap,
    Globe,
    Laptop,
} from "lucide-react";

const HrProfile = () => {

    // Zustand Store থেকে Employee data নেওয়া
    const employees = useEmployeeStore(
        (state) => state.employees
    );

    const loading = useEmployeeStore(
        (state) => state.loading
    );

    const loadEmployees = useEmployeeStore(
        (state) => state.loadEmployees
    );

    // Component প্রথমবার load হলে Employee data load হবে
    useEffect(() => {
        loadEmployees();
    }, [loadEmployees]);

    // ID 1 এর Employee খুঁজে বের করা
    const employee = employees.find(
        (emp) => String(emp.id) === "1"
    );

    // Loading state
    if (loading && employees.length === 0) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F0FDF4]">
                <p className="text-emerald-600 font-semibold">
                    Loading Profile...
                </p>
            </div>
        );
    }

    // Employee পাওয়া না গেলে
    if (!employee) {
        return (
            <div className="p-8 text-center text-red-500">
                Profile not found!
            </div>
        );
    }

    // Employee-এর নাম তৈরি করা
    const fullName =
        employee.name ||
        `${employee.firstName || ""} ${employee.lastName || ""}`.trim();

    // Company information
    const companyName =
        employee.company?.name || employee.companyName;

    const companyDepartment =
        employee.company?.department || employee.department;

    const designation =
        employee.company?.title || employee.designation;

    // Hair information
    const hairColor =
        employee.hair?.color || employee.hairColor || "";

    const hairType =
        employee.hair?.type || employee.hairType || "";

    return (
        <div className="min-h-screen bg-[#F0FDF4] p-4 sm:p-6 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">
                    HR Profile
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    View your personal and professional information.
                </p>
            </div>

            {/* Profile Header */}
            <div className="mb-6 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">

                <div className="h-36 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600"></div>

                <div className="px-4 pb-6 sm:px-6">

                    <div className="-mt-14 flex flex-col gap-5 sm:flex-row sm:items-end">

                        <img
                            src={employee.image || "/default-avatar.png"}
                            alt={fullName}
                            className="h-28 w-28 rounded-2xl border-4 border-white bg-white object-cover shadow-md"
                        />

                        <div className="min-w-0 flex-1 break-words pt-2">

                            <h2 className="text-2xl font-bold text-gray-800">
                                {fullName || "Not available"}
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                @{employee.username || "Not available"}
                            </p>

                            <p className="mt-1 text-sm font-semibold capitalize text-emerald-600">
                                {employee.role || designation || "Employee"}
                            </p>

                        </div>

                        <div className="rounded-xl bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            Employee ID: {employee.id}
                        </div>

                    </div>
                </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                {/* Personal Information */}
                <Section
                    title="Personal Information"
                    icon={<UserRound size={21} />}
                    color="emerald"
                >
                    <Info label="First Name" value={employee.firstName || fullName?.split(" ")[0]} />
                    <Info label="Last Name" value={employee.lastName || fullName?.split(" ").slice(1).join(" ")} />
                    <Info label="Maiden Name" value={employee.maidenName} />
                    <Info label="Age" value={employee.age} />
                    <Info label="Gender" value={employee.gender} />
                    <Info label="Date of Birth" value={employee.birthDate} />
                    <Info label="Blood Group" value={employee.bloodGroup} />
                    <Info label="Height" value={employee.height ? `${employee.height} cm` : null} />
                    <Info label="Weight" value={employee.weight ? `${employee.weight} kg` : null} />
                    <Info label="Eye Color" value={employee.eyeColor} />

                    <Info
                        label="Hair"
                        value={
                            hairColor || hairType
                                ? `${hairColor} ${hairType}`.trim()
                                : null
                        }
                    />
                </Section>

                {/* Contact Information */}
                <Section
                    title="Contact Information"
                    icon={<Mail size={21} />}
                    color="emerald"
                >
                    <Info label="Email" value={employee.email} />
                    <Info label="Phone" value={employee.phone} />
                    <Info label="Username" value={employee.username} />
                    <Info label="IP Address" value={employee.ip} />
                    <Info label="MAC Address" value={employee.macAddress} />
                    <Info label="Address" value={employee.address?.address} />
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
                    color="emerald"
                >
                    <Info label="Company" value={companyName} />
                    <Info label="Department" value={companyDepartment} />
                    <Info label="Designation" value={designation} />

                    <Info
                        label="Office Address"
                        value={employee.company?.address?.address}
                    />

                    <Info
                        label="Office City"
                        value={employee.company?.address?.city}
                    />

                    <Info
                        label="Office State"
                        value={employee.company?.address?.state}
                    />

                    <Info
                        label="Office Country"
                        value={employee.company?.address?.country}
                    />

                    <Info
                        label="Office Postal Code"
                        value={employee.company?.address?.postalCode}
                    />
                </Section>

                {/* Education Information */}
                <Section
                    title="Education Information"
                    icon={<GraduationCap size={21} />}
                    color="emerald"
                >
                    <Info label="University" value={employee.university} />
                </Section>

                {/* Bank Information */}
                <Section
                    title="Bank Information"
                    icon={<CreditCard size={21} />}
                    color="emerald"
                >
                    <Info label="Card Type" value={employee.bank?.cardType} />
                    <Info label="Card Expiry" value={employee.bank?.cardExpire} />
                    <Info label="Currency" value={employee.bank?.currency} />
                </Section>

                {/* System Information */}
                <Section
                    title="System Information"
                    icon={<Laptop size={21} />}
                    color="emerald"
                >
                    <Info label="User Agent" value={employee.userAgent} />
                    <Info label="Role" value={employee.role} />
                </Section>

                {/* Other Information */}
                <Section
                    title="Other Information"
                    icon={<Globe size={21} />}
                    color="emerald"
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
        emerald: {
            card: "bg-emerald-50 border-emerald-100",
            icon: "bg-emerald-100 text-emerald-700",
            divider: "border-emerald-100",
        },

        blue: {
            card: "bg-blue-50 border-blue-100",
            icon: "bg-blue-100 text-blue-700",
            divider: "border-blue-100",
        },

        purple: {
            card: "bg-violet-50 border-violet-100",
            icon: "bg-violet-100 text-violet-700",
            divider: "border-violet-100",
        },

        orange: {
            card: "bg-orange-50 border-orange-100",
            icon: "bg-orange-100 text-orange-700",
            divider: "border-orange-100",
        },

        pink: {
            card: "bg-pink-50 border-pink-100",
            icon: "bg-pink-100 text-pink-700",
            divider: "border-pink-100",
        },

        cyan: {
            card: "bg-cyan-50 border-cyan-100",
            icon: "bg-cyan-100 text-cyan-700",
            divider: "border-cyan-100",
        },

        teal: {
            card: "bg-teal-50 border-teal-100",
            icon: "bg-teal-100 text-teal-700",
            divider: "border-teal-100",
        },
    };

    const selectedColor = colors[color] || colors.emerald;

    return (
        <div
            className={`rounded-2xl border p-6 shadow-sm transition hover:shadow-md ${selectedColor.card}`}
        >

            {/* Section Header */}
            <div className="mb-6 flex items-center gap-3">

                <div className={`rounded-xl p-2.5 ${selectedColor.icon}`}>
                    {icon}
                </div>

                <h3 className="text-lg font-bold text-gray-800">
                    {title}
                </h3>

            </div>

            {/* Information Rows */}
            <div className="space-y-5">
                {children}
            </div>

        </div>
    );
}


// Reusable Information Row
function Info({ label, value }) {

    return (
        <div className="flex flex-col gap-1 border-b border-black/5 pb-3 last:border-0 sm:flex-row sm:items-start sm:gap-4">

            <p className="shrink-0 text-xs text-gray-500 sm:w-36">
                {label}
            </p>

            <p className="min-w-0 break-words text-sm font-semibold text-gray-700">
                {value !== null && value !== undefined && value !== ""
                    ? String(value)
                    : "Not available"}
            </p>

        </div>
    );
}

export default HrProfile;
