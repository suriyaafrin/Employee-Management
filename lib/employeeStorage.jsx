
const EMPLOYEES_STORAGE_KEY = "ems_employees";
const DUMMY_USERS_URL = "https://dummyjson.com/users?limit=50";

const DEPARTMENTS = [
    "Engineering",
    "Human Resources",
    "Product & Design",
    "Sales & Marketing",
    "Finance & Operations",
];

const getToday = () => new Date().toISOString().slice(0, 10);

// API থেকে পাওয়া data-কে নিজের Employee structure-এ convert

function mapDummyUserToEmployee(user) {
    return {
        // API Employee Information
        id: user.id,
        name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        email: user.email || "",
        phone: user.phone || "",
        image: user.image || "",

        age: Number(user.age) || 0,
        gender: user.gender || "",
        birthDate: user.birthDate || "",

        department: user.company?.department || "Unassigned",
        designation: user.company?.title || "Team Member",

        // User Role from API
        role: user.role || "user",

        university: user.university || "",

        address: {
            address: user.address?.address || "",
            city: user.address?.city || "",
            state: user.address?.state || "",
            postalCode: user.address?.postalCode || "",
            country: user.address?.country || "",
        },

        // Custom HR Management Information
        salary: 0,

        joiningDate: "2025-01-15",

        employmentStatus: "active",

        attendance: {
            presentDays: 0,
            absentDays: 0,
            lateDays: 0,
        },

        leave: {
            totalLeaves: 20,
            usedLeaves: 0,
            remainingLeaves: 20,
        },

        performance: {
            score: 0,
            rating: "Not Rated",
        },

        employmentType: "Full-time",

        workMode: "On-site",
    };
}


// LocalStorage থেকে Employee আনা
export function getStoredEmployees() {
    if (typeof window === "undefined") return [];

    try {
        const raw = localStorage.getItem(EMPLOYEES_STORAGE_KEY);

        if (!raw) return [];

        const parsed = JSON.parse(raw);

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// LocalStorage-এ Employee save করা
export function saveEmployees(employees) {
    if (typeof window === "undefined") return;

    localStorage.setItem(
        EMPLOYEES_STORAGE_KEY,
        JSON.stringify(employees)
    );
}

// API থেকে data আনা এবং LocalStorage sync করা
export async function fetchAndSyncEmployees({
                                                forceRefresh = false,
                                            } = {}) {
    if (!forceRefresh) {
        const existing = getStoredEmployees();

        if (existing.length > 0) {
            return existing;
        }
    }

    const response = await fetch(DUMMY_USERS_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch employee records.");
    }

    const data = await response.json();

    const users = Array.isArray(data.users) ? data.users : [];

    const mappedEmployees = users.map(mapDummyUserToEmployee);

    saveEmployees(mappedEmployees);

    return mappedEmployees;
}

// নির্দিষ্ট Employee খুঁজে বের করা
export function getEmployeeById(id) {
    const employees = getStoredEmployees();

    return (
        employees.find(
            (emp) => String(emp.id) === String(id)
        ) || null
    );
}

// নতুন Employee তৈরি করা
export function createEmployee(payload) {
    const employees = getStoredEmployees();

    const maxId = employees.reduce(
        (max, item) => Math.max(max, Number(item.id) || 0),
        0
    );

    const totalLeaves = Number(payload.totalLeaves ?? 20);
    const usedLeaves = Number(payload.usedLeaves ?? 0);

    const newEmployee = {
        id: maxId + 1,

        // API Information - manually entered
        name: (payload.name || "").trim(),
        email: (payload.email || "").trim(),
        phone: (payload.phone || "").trim(),
        image: payload.image || "",

        age: Number(payload.age) || 0,
        gender: payload.gender || "",
        birthDate: payload.birthDate || "",

        department: payload.department || "",
        designation: (payload.designation || "").trim(),

        university: payload.university || "",

        address: {
            address: payload.address?.address || "",
            city: payload.address?.city || "",
            state: payload.address?.state || "",
            postalCode: payload.address?.postalCode || "",
            country: payload.address?.country || "",
        },

        // Custom HR Information
        salary: Number(payload.salary) || 0,

        joiningDate: payload.joiningDate || getToday(),

        employmentStatus: payload.employmentStatus || "active",

        attendance: {
            presentDays: Number(payload.attendance?.presentDays) || 0,
            absentDays: Number(payload.attendance?.absentDays) || 0,
            lateDays: Number(payload.attendance?.lateDays) || 0,
        },

        leave: {
            totalLeaves,
            usedLeaves,
            remainingLeaves: Math.max(0, totalLeaves - usedLeaves),
        },

        performance: {
            score: Number(payload.performance?.score) || 0,
            rating: payload.performance?.rating || "Not Rated",
        },

        employmentType: payload.employmentType || "Full-time",

        workMode: payload.workMode || "On-site",
    };

    const updatedEmployees = [newEmployee, ...employees];

    saveEmployees(updatedEmployees);

    return newEmployee;
}

// Employee Update করা
export function updateEmployee(id, updates) {
    const employees = getStoredEmployees();

    let updatedRecord = null;

    const updatedEmployees = employees.map((emp) => {
        if (String(emp.id) !== String(id)) {
            return emp;
        }

        const updatedLeave = updates.leave
            ? {
                ...emp.leave,
                ...updates.leave,
            }
            : emp.leave;

        if (updatedLeave) {
            updatedLeave.remainingLeaves = Math.max(
                0,
                updatedLeave.totalLeaves - updatedLeave.usedLeaves
            );
        }

        updatedRecord = {
            ...emp,
            ...updates,

            address: updates.address
                ? { ...emp.address, ...updates.address }
                : emp.address,

            attendance: updates.attendance
                ? { ...emp.attendance, ...updates.attendance }
                : emp.attendance,

            leave: updatedLeave,

            performance: updates.performance
                ? { ...emp.performance, ...updates.performance }
                : emp.performance,

            id: emp.id,
        };

        return updatedRecord;
    });

    saveEmployees(updatedEmployees);

    return updatedRecord;
}

// Employee Delete করা
export function deleteEmployee(id) {
    const employees = getStoredEmployees();

    const filteredEmployees = employees.filter(
        (emp) => String(emp.id) !== String(id)
    );

    saveEmployees(filteredEmployees);

    return filteredEmployees;
}

// Department Dropdown Options
export function getDepartmentOptions() {
    return DEPARTMENTS.map((dept) => ({
        value: dept,
        label: dept,
    }));
}
