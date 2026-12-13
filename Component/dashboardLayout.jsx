
"use client";

import Sidebar from "./sidebar";
import Navbar from "./navbar";
import { EmployeeSearchProvider } from "./employeeSearchContext";

export default function DashboardLayout({ children }) {
    return (
        <EmployeeSearchProvider>
            <div className="flex min-h-screen w-full">

                {/* Sidebar */}
                <Sidebar />

                {/* Main Content */}
                <div className="flex min-w-0 flex-1 flex-col">

                    <Navbar />

                    <main className="w-full min-w-0 flex-1">
                        {children}
                    </main>

                </div>

            </div>
        </EmployeeSearchProvider>
    );
}
