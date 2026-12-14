
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    Search,
    UserRound,
    Bell,
    ChevronDown,
    X,
    Menu,
} from "lucide-react";

import { useEmployeeSearch } from "./employeeSearchContext";

export default function Navbar({ employee, onMenuClick }) {
    const [inputValue, setInputValue] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);

    const router = useRouter();

    const {
        setSearchValue,
        employees = [],
    } = useEmployeeSearch();

    // Search suggestions
    const filteredSuggestions = employees.filter((item) => {
        const search = inputValue.trim().toLowerCase();

        if (search.length < 2) return false;

        const fullName =
            `${item.firstName || ""} ${item.lastName || ""}`.toLowerCase();

        return (
            fullName.includes(search) ||
            item.email?.toLowerCase().includes(search) ||
            item.phone?.toLowerCase().includes(search) ||
            item.company?.department?.toLowerCase().includes(search) ||
            item.company?.title?.toLowerCase().includes(search)
        );
    }).slice(0, 5);

    // Handle Search
    const handleSearch = (e) => {
        e.preventDefault();

        setSearchValue(inputValue.trim());
        setShowSuggestions(false);
    };

    // Select employee
    const handleSelectEmployee = (item) => {
        setInputValue(`${item.firstName} ${item.lastName}`);

        setSearchValue(`${item.firstName} ${item.lastName}`);

        setShowSuggestions(false);

        router.push(`/employee/${item.id}`);
    };

    // Clear Search
    const handleClear = () => {
        setInputValue("");
        setSearchValue("");
        setShowSuggestions(false);
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white px-3 py-3 sm:px-6 sm:py-4 shadow-sm">

            <div className="flex items-center justify-between gap-2 sm:gap-5">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                    className="shrink-0 rounded-lg p-2 text-gray-600 hover:bg-emerald-50 lg:hidden"
                >
                    <Menu size={22} />
                </button>


                {/* Search Bar */}
                <form
                    onSubmit={handleSearch}
                    className="relative flex min-w-0 flex-1 max-w-xl items-center rounded-xl border border-gray-200 bg-gray-50 px-2 py-1.5 sm:px-4 sm:py-2 transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100"
                >
                    <Search
                        size={19}
                        className="hidden shrink-0 text-emerald-600 sm:block"
                    />

                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => {
                            const value = e.target.value;

                            setInputValue(value);
                            setShowSuggestions(true);
                            setSearchValue(value.trim());
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        placeholder="Search employees, departments..."
                        className="w-full min-w-0 bg-transparent px-2 sm:px-3 py-1 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                    />

                    {inputValue && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="mr-2 text-gray-400 transition hover:text-gray-700"
                        >
                            <X size={17} />
                        </button>
                    )}

                    <button
                        type="submit"
                        className="flex items-center shrink-0 gap-2 rounded-lg bg-emerald-600 p-2 sm:px-4 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                        <Search size={16} />
                        <span className="sr-only md:not-sr-only">Search</span>
                    </button>

                    {/* Suggestions Dropdown */}
                    {showSuggestions && inputValue.trim().length >= 2 && (
                        <div className="fixed left-3 right-3 top-[72px] z-[60] max-h-80 sm:absolute sm:left-0 sm:right-auto sm:top-full sm:mt-2 sm:w-full sm:min-w-72 overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">

                            {filteredSuggestions.length > 0 ? (
                                filteredSuggestions.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => handleSelectEmployee(item)}
                                        className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-emerald-50"
                                    >
                                        {item.image ? (
                                            <img
                                                src={item.image}
                                                alt={item.firstName}
                                                className="h-10 w-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                                                {item.firstName?.[0]}
                                            </div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {item.firstName} {item.lastName}
                                            </p>

                                            <p className="truncate text-xs text-gray-500">
                                                {item.email}
                                            </p>

                                            <p className="text-xs text-emerald-600">
                                                {item.company?.department || "Employee"}
                                            </p>
                                        </div>

                                        <span className="text-xs text-gray-400">
                                            View
                                        </span>
                                    </button>
                                ))
                            ) : (
                                <p className="px-3 py-5 text-center text-sm text-gray-400">
                                    No employees found
                                </p>
                            )}
                        </div>
                    )}
                </form>

                {/* Right Section */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-5">

                    {/* Notification */}
                    <button
                        type="button"
                        className="relative rounded-xl bg-gray-50 p-2.5 text-gray-500 transition hover:bg-emerald-50 hover:text-emerald-600"
                    >
                        <Bell size={20} />

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                    </button>

                    {/* Profile */}
                    <Link
                        href="/profile"
                        className="flex items-center gap-3 rounded-xl border-gray-200 p-1 sm:border-l sm:p-2 sm:pl-5 transition hover:bg-emerald-50"
                    >
                        <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 shadow-sm">

                            {employee?.image ? (
                                <img
                                    src={employee.image}
                                    alt={employee.firstName}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <UserRound
                                    size={23}
                                    className="text-white"
                                />
                            )}

                        </div>

                        <div className="hidden md:block">
                            <h4 className="text-sm font-bold text-gray-800">
                                {employee
                                    ? `${employee.firstName} ${employee.lastName}`
                                    : "HR Profile"}
                            </h4>

                            <span className="text-xs font-medium capitalize text-emerald-600">
                                {employee?.company?.title || "HR Manager"}
                            </span>
                        </div>

                        <ChevronDown
                            size={18}
                            className="hidden text-gray-400 sm:block"
                        />
                    </Link>

                </div>
            </div>
        </nav>
    );
}
