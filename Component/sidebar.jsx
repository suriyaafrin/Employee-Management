"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

function SidebarNav() {
    const pathname = usePathname();

    const menuItems = [
        {
            name: "Dashboard",
            href: "/dashboard",
        },
        {
            name: "Employees",
            href: "/employee",
        },
        {
            name: "Departments",
            href: "/Department",
        },
        {
            name: "My Profile",
            href: "/profile",
        },
    ];

    return (
        <aside className="sticky top-0 box-border h-screen w-[250px] min-w-[250px] shrink-0 border-r border-[#293631] bg-[#1B2522] px-4 py-6">

            {/* Logo */}
            <img
                src="/logo.svg"
                alt="StaffHub logo"
                className="mb-6 block h-auto w-40"
            />

            {/* Navigation */}
            <nav className="flex flex-col gap-3">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`relative rounded-lg px-3 py-3 text-sm no-underline transition-all duration-300 ${
                                isActive
                                    ? "bg-[#263D34] font-semibold text-[#5BC6A2]"
                                    : "font-medium text-[#A7B2AC] hover:bg-[#263D34] hover:text-[#5BC6A2]"
                            }`}
                        >
                            {isActive && (
                                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[#5BC6A2]" />
                            )}

                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}

export default function Sidebar() {
    return (
        <Suspense
            fallback={
                <aside className="h-screen w-[250px] shrink-0 bg-[#1B2522] px-4 py-6">
                    <img
                        src="/logo.svg"
                        alt="StaffHub logo"
                        className="mb-6 block h-auto w-40"
                    />
                </aside>
            }
        >
            <SidebarNav />
        </Suspense>
    );
}