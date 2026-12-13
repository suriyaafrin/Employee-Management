
"use client";

import { useState } from "react";
import { addEmployee } from "@/lib/api";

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

const AddEmployeeForm = ({ onAdd }) => {

    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Name fields: only letters, spaces, hyphens and apostrophes
        const nameFields = ["firstName", "lastName", "maidenName"];

        if (nameFields.includes(name)) {
            const onlyLetters = /^[A-Za-z\s'-]*$/;

            // Invalid character হলে state update হবে না
            if (!onlyLetters.test(value)) {
                return;
            }
        }

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Submit Form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        const employeeData = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            maidenName: formData.maidenName,
            age: Number(formData.age),
            gender: formData.gender,
            email: formData.email,
            phone: formData.phone,
            username: formData.username,
            birthDate: formData.birthDate,
            image: formData.image,
            bloodGroup: formData.bloodGroup,
            height: formData.height === "" ? 0 : Number(formData.height),
            weight: formData.weight === "" ? 0 : Number(formData.weight),
            eyeColor: formData.eyeColor,

            hair: {
                color: formData.hairColor,
                type: formData.hairType,
            },

            university: formData.university,

            address: {
                address: formData.address,
                city: formData.city,
                state: formData.state,
                stateCode: formData.stateCode,
                postalCode: formData.postalCode,
                country: formData.country,
            },

            company: {
                name: formData.companyName,
                department: formData.department,
                title: formData.jobTitle,
            },

            role: formData.role,
        };

        try {
            // Call API function from api.js
            const data = await addEmployee(employeeData);

            // Add employee to parent component
            onAdd({
                ...employeeData,
                ...data,
                company: employeeData.company,
                address: employeeData.address,
                hair: employeeData.hair,
            });

            // Reset Form
            setFormData(initialForm);

            // Close Modal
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

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-xl">

                        {/* Modal Header */}
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">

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
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-gray-500 hover:bg-gray-100"
                            >
                                ×
                            </button>

                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-7 p-6">

                            {/* Personal Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Personal Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                    {renderInput("First Name", "firstName", "text", true)}
                                    {renderInput("Last Name", "lastName", "text", true)}
                                    {renderInput("Maiden Name", "maidenName", "text")}
                                    {renderInput("Age", "age", "number", true)}

                                    {renderSelect(
                                        "Gender",
                                        "gender",
                                        ["male", "female", "other"],
                                        true
                                    )}

                                    {renderInput("Date of Birth", "birthDate", "date")}
                                    {renderInput("Blood Group", "bloodGroup", "text")}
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

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                    {renderInput("Street Address", "address", "text")}
                                    {renderInput("City", "city", "text")}
                                    {renderInput("State", "state", "text")}
                                    {renderInput("State Code", "stateCode", "text")}
                                    {renderInput("Postal Code", "postalCode", "text")}
                                    {renderInput("Country", "country", "text")}

                                </div>
                            </section>

                            {/* Job Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Job Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                    {renderInput("Company Name", "companyName", "text")}
                                    {renderInput("Department", "department", "text")}
                                    {renderInput("Job Title", "jobTitle", "text")}

                                    {renderSelect(
                                        "Role",
                                        "role",
                                        ["admin", "moderator", "user"]
                                    )}

                                    {renderInput("University", "university", "text")}

                                </div>
                            </section>

                            {/* Additional Information */}
                            <section>
                                <h3 className="mb-4 border-b border-gray-100 pb-2 font-semibold text-emerald-700">
                                    Additional Information
                                </h3>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                    {renderInput("Height (cm)", "height", "number")}
                                    {renderInput("Weight (kg)", "weight", "number")}
                                    {renderInput("Eye Color", "eyeColor", "text")}
                                    {renderInput("Hair Color", "hairColor", "text")}
                                    {renderInput("Hair Type", "hairType", "text")}

                                </div>
                            </section>

                            {/* Error Message */}
                            {message && (
                                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {message}
                                </p>
                            )}

                            {/* Buttons */}
                            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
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
            )}
        </>
    );
};

export default AddEmployeeForm;
