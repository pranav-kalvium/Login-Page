document.addEventListener("DOMContentLoaded", function() {
    const welcomeMsg = document.getElementById("welcomeMsg");
    if (sessionStorage.getItem("isLoggedIn") === "true") {
        welcomeMsg.textContent = "✨ Welcome Back, Master Pranav! ✨";
        sessionStorage.removeItem("isLoggedIn");
    } else {
        window.location.href = "index.html";
    }
});