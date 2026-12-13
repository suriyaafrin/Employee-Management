
export async function getEmployees() {
    const res = await fetch("https://dummyjson.com/users", {
        next: {
            revalidate: 60,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch employees");
    }

    const data = await res.json();
    return data.users;
}

export async function getEmployeeById(id) {
    const res = await fetch(`https://dummyjson.com/users/${id}`, {
        next: {
            revalidate: 60,
        },
    });

    if (!res.ok) {
        return null;
    }

    return res.json();
}

// Add Employee
export async function addEmployee(employeeData) {
    const res = await fetch("https://dummyjson.com/users/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
    });

    if (!res.ok) {
        throw new Error("Failed to add employee");
    }

    return res.json();
}
