const API_URL = "http://localhost:8084/api/users";

document.addEventListener("DOMContentLoaded", () => {
    loadUsers();

    document.getElementById("userForm").addEventListener("submit", function (e) {
        e.preventDefault();

        const id = document.getElementById("userId").value;
        const user = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value
        };

        if (id) {
            fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user)
            }).then(loadUsers);
        } else {
            fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user)
            }).then(loadUsers);
        }

        this.reset();
        document.getElementById("userId").value = "";
    });
});

function loadUsers() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("userTable");
            table.innerHTML = "";

            data.forEach(user => {
                table.innerHTML += `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.phone}</td>
                        <td>
                            <button onclick="editUser(${user.id}, '${user.name}', '${user.email}', '${user.phone}')">Edit</button>
                            <button onclick="deleteUser(${user.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        })
        .catch(err => console.error("Error:", err));
}

function deleteUser(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(loadUsers);
}

function editUser(id, name, email, phone) {
    document.getElementById("userId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("phone").value = phone;
}
