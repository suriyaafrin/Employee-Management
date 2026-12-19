
"use client";

import { useState } from "react";
import { useEmployeeStore } from "../app/store/employeeStore";

const initialForm = {
    firstName: "",
    lastName: "",
    maidenName: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    username: "",
    birthDate: "",
    image: "",
    bloodGroup: "",
    height: "",
    weight: "",
    eyeColor: "",
    hairColor: "",
    hairType: "",
    university: "",
    address: "",
    city: "",
    state: "",
    stateCode: "",
    postalCode: "",
    country: "",
    companyName: "",
    department: "",
    jobTitle: "",
    role: "",
};

const AddEmployeeForm = () => {
    // Zustand Store থেকে addEmployee function নেওয়া
    const addEmployee = useEmployeeStore(
        (state) => state.addEmployee
    );

    // Local component state
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        const nameFields = ["firstName", "lastName", "maidenName"];

        if (nameFields.includes(name)) {
            const onlyLetters = /^[A-Za-z\s'-]*$/;

            if (!onlyLetters.test(value)) {
                return;
            }
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Submit Form - Save Employee through Zustand
    const handleSubmit = (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        const employeeData = {
            // Personal Information
            name: `${formData.firstName} ${formData.lastName}`.trim(),
            firstName: formData.firstName,
            lastName: formData.lastName,
            maidenName: formData.maidenName,
            age: Number(formData.age) || 0,
            gender: formData.gender,
            email: formData.email.trim(),
            phone: formData.phone,
            username: formData.username,
            birthDate: formData.birthDate,
            image: formData.image,
            bloodGroup: formData.bloodGroup,

            // Additional Information
            height: formData.height === "" ? 0 : Number(formData.height),
            weight: formData.weight === "" ? 0 : Number(formData.weight),
            eyeColor: formData.eyeColor,

            hair: {
                color: formData.hairColor,
                type: formData.hairType,
            },

            // Education
            university: formData.university,

            // Address Information
            address: {
                address: formData.address,
                city: formData.city,
                state: formData.state,
                stateCode: formData.stateCode,
                postalCode: formData.postalCode,
                country: formData.country,
            },

            // Job Information
            companyName: formData.companyName,
            department: formData.department,
            designation: formData.jobTitle,
            role: formData.role,
        };

        try {
            // Zustand Store-এ Employee add করা
            const newEmployee = addEmployee(employeeData);

            console.log("New Employee Added:", newEmployee);

            // Form reset
            setFormData(initialForm);
            setIsOpen(false);
            setMessage("");

        } catch (error) {
            console.error("Employee Add Error:", error);

            setMessage("Failed to add employee. Please try again.");

        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

    const labelClass =
        "mb-1.5 block text-sm font-medium text-gray-700";

    // Input Component
    const renderInput = (label, name, type = "text", required = false) => (
        <div>
            <label className={labelClass}>
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required={required}
                className={inputClass}
                placeholder={`Enter ${label.toLowerCase()}`}
            />
        </div>
    );

    // Select Component
    const renderSelect = (label, name, options, required = false) => (
        <div>
            <label className={labelClass}>
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <select
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required={required}
                className={inputClass}
            >
                <option value="">Select {label}</option>

                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );

    return (
        <>
            {/* Add Employee Button */}
            <button
                type="button"
                onClick={() => {
                    setMessage("");
                    setIsOpen(true);
                }}
                className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
                + Add Employee
            </button>

            {/* Sidebar Overlay */}
            <div
                className={`fixed inset-0 z-50 bg-black/30 transition-opacity duration-300 ${
                    isOpen
                        ? "visible opacity-100"
                        : "invisible opacity-0"
                }`}
                onClick={() => setIsOpen(false)}
            >
                {/* Right Sidebar */}
                <div
                    className={`fixed right-0 top-0 flex h-dvh w-full max-w-2xl flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
                        isOpen
                            ? "translate-x-0"
                            : "translate-x-full"
                    }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Sidebar Header */}
                    <div className="flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 py-5">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                Add New Employee
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Enter employee information below.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-gray-500 transition hover:bg-gray-100"
                        >
                            ×
                        </button>
                    </div>

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        {/* Scrollable Form Content */}
                        <div className="flex-1 space-y-7 overflow-y-auto p-4 sm:p-6">

                            {/* Personal Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Personal Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {renderInput("First Name", "firstName", "text", true)}
                                    {renderInput("Last Name", "lastName", "text", true)}
                                    {renderInput("Maiden Name", "maidenName")}
                                    {renderInput("Age", "age", "number", true)}

                                    {renderSelect(
                                        "Gender",
                                        "gender",
                                        ["male", "female", "other"],
                                        true
                                    )}

                                    {renderInput("Date of Birth", "birthDate", "date")}
                                    {renderInput("Blood Group", "bloodGroup")}
                                    {renderInput("Profile Image URL", "image", "url")}
                                    {renderInput("Username", "username", "text", true)}

                                </div>
                            </section>

                            {/* Contact Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Contact Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {renderInput("Email Address", "email", "email", true)}
                                    {renderInput("Phone Number", "phone", "tel", true)}

                                </div>
                            </section>

                            {/* Address Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Address Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {renderInput("Street Address", "address")}
                                    {renderInput("City", "city")}
                                    {renderInput("State", "state")}
                                    {renderInput("State Code", "stateCode")}
                                    {renderInput("Postal Code", "postalCode")}
                                    {renderInput("Country", "country")}

                                </div>
                            </section>

                            {/* Job Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Job Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4">

                                    {renderInput("Company Name", "companyName")}
                                    {renderInput("Department", "department")}
                                    {renderInput("Job Title", "jobTitle")}

                                    {renderSelect(
                                        "Role",
                                        "role",
                                        ["admin", "moderator", "user"]
                                    )}

                                    {renderInput("University", "university")}

                                </div>
                            </section>

                            {/* Additional Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Additional Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {renderInput("Height (cm)", "height", "number")}
                                    {renderInput("Weight (kg)", "weight", "number")}
                                    {renderInput("Eye Color", "eyeColor")}
                                    {renderInput("Hair Color", "hairColor")}
                                    {renderInput("Hair Type", "hairType")}

                                </div>
                            </section>

                            {/* Error Message */}
                            {message && (
                                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {message}
                                </p>
                            )}

                        </div>

                        {/* Sidebar Footer */}
                        <div className="flex shrink-0 justify-end gap-3 border-t border-gray-100 bg-white px-6 py-4">

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                            >
                                {loading ? "Saving..." : "Save Employee"}
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AddEmployeeForm;
