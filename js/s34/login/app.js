async function handleLogin(e) {
    e.preventDefault();

    const usernameValue = document.getElementById("username").value;
    const passwordValue = document.getElementById("password").value;

    const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username: usernameValue,
            password: passwordValue,
        }),
    });

    if (!response.ok) {
        const errorBox = document.getElementById("error-box");
        errorBox.style.display = "block";
        return;
    }

    const result = await response.json();

    localStorage.setItem("token", result.accessToken);

    document.location.replace("../dashboard/index.html");
}

async function checkAuth() {
    console.log("helo");
    const token = localStorage.getItem("token");
    if (token) {
        const response = await fetch("https://dummyjson.com/auth/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`, //JWT token = Bearer token
            },
        });
        if (response.ok) {
            document.location.replace("../dashboard/index.html");
        }
    }
}
