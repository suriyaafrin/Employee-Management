
"use client";

import { createContext, useContext, useState } from "react";

const EmployeeSearchContext = createContext(null);

export function EmployeeSearchProvider({ children }) {
    const [searchValue, setSearchValue] = useState("");
    const [employees, setEmployees] = useState([]);

    return (
        <EmployeeSearchContext.Provider
            value={{
                searchValue,
                setSearchValue,
                employees,
                setEmployees,
            }}
        >
            {children}
        </EmployeeSearchContext.Provider>
    );
}

export function useEmployeeSearch() {
    return useContext(EmployeeSearchContext);
}
