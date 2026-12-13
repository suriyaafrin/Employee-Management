
"use client";

import { Trash2 } from "lucide-react";

export default function DeleteDeptButton() {
    const handleDelete = () => {
        // Delete functionality will be added here
    };

    return (
        <button
            type="button"
            onClick={handleDelete}
            title="Delete Department"
            aria-label="Delete Department"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 shadow-sm transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-md"
        >
            <Trash2 size={17} strokeWidth={2} />
        </button>
    );
}
