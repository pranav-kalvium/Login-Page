// success.js

// Check if user came from login (simple flag in sessionStorage)
document.addEventListener("DOMContentLoaded", function() {
    const welcomeMsg = document.getElementById("welcomeMsg");

    // Check login flag
    if (sessionStorage.getItem("isLoggedIn") === "true") {
        welcomeMsg.textContent = "Welcome, kalvian! You have successfully logged in.";
        // Optionally, clear the flag so refresh requires login again
        sessionStorage.removeItem("isLoggedIn");
    } else {
        // Not logged in, redirect to login page
        window.location.href = "index.html";
    }
});