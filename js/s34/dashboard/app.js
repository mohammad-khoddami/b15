async function checkAuth() {
    const token = localStorage.getItem("token");
    if (!token) {
        document.location.replace("../login/index.html");
    } else {
        const response = await fetch("https://dummyjson.com/auth/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`, //JWT token = Bearer token
            },
        });
        if (response.ok) {
            const result = await response.json();
            const fullname = document.getElementById("fullname");
            fullname.innerHTML = `${result.firstName} ${result.lastName}`;
        } else {
            document.location.replace("../login/index.html");
        }
    }
}
