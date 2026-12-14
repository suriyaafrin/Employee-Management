
"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Navbar from "./navbar";
import { EmployeeSearchProvider } from "./employeeSearchContext";

export default function DashboardLayout({ children }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <EmployeeSearchProvider>
            <div className="flex min-h-screen w-full">

                {/* Sidebar */}
                <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

                {/* Main Content */}
                <div className="flex min-w-0 flex-1 flex-col">

                    <Navbar onMenuClick={() => setMenuOpen(true)} />

                    <main className="w-full min-w-0 flex-1">
                        {children}
                    </main>

                </div>

            </div>
        </EmployeeSearchProvider>
    );
}
