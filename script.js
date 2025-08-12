document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page refresh

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (username === "" || password === "") {
        errorMsg.textContent = "Please fill in all fields.";
        return;
    }

    // Simple check (In real apps, check on server)
    if (username === "admin" && password === "1234") {
        alert("Login successful!");
        window.location.href = "welcome.html"; // Redirect
    } else {
        errorMsg.textContent = "Invalid username or password.";
    }
});
