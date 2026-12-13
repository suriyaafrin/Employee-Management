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