// script.js

// Hardcoded credentials
const VALID_USERNAME = "Pranav";
const VALID_PASSWORD = "stonesea";

// DOM elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const feedbackMessage = document.getElementById("feedbackMessage");

function validateUsername(username) {
    if (!username) return "Username cannot be empty.";
    return "";
}

function validatePassword(password) {
    if (!password) return "Password cannot be empty.";
    return "";
}

document.addEventListener("DOMContentLoaded", function() {
    function validateInput() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        feedbackMessage.textContent = "";

        if (username === "") {
            feedbackMessage.textContent = "Username cannot be empty.";
            return false;
        }

        if (password === "") {
            feedbackMessage.textContent = "Password cannot be empty.";
            return false;
        }

        return true;
    }

    function authenticateUser() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            feedbackMessage.textContent = "Login successful! Redirecting...";
            feedbackMessage.style.color = "#38f9d7";
            // Optionally, redirect after a short delay
            setTimeout(() => {
                window.location.href = "success.html"; // Or show a success message/page
            }, 1200);
        } else {
            feedbackMessage.textContent = "Invalid username or password.";
            feedbackMessage.style.color = "#ff4d4f";
            // Shake animation for feedback
            loginForm.classList.add("shake");
            setTimeout(() => loginForm.classList.remove("shake"), 500);
        }
    }

    // Real-time validation
    usernameInput.addEventListener("input", () => {
        usernameError.textContent = validateUsername(usernameInput.value);
        feedbackMessage.textContent = "";
    });
    passwordInput.addEventListener("input", () => {
        passwordError.textContent = validatePassword(passwordInput.value);
        feedbackMessage.textContent = "";
    });

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // Validate inputs
        const usernameVal = usernameInput.value.trim();
        const passwordVal = passwordInput.value;

        const usernameValidation = validateUsername(usernameVal);
        const passwordValidation = validatePassword(passwordVal);

        usernameError.textContent = usernameValidation;
        passwordError.textContent = passwordValidation;

        if (usernameValidation || passwordValidation) {
            feedbackMessage.textContent = "Please fix the errors above.";
            feedbackMessage.style.color = "#ff4d4f";
            return;
        }

        // Authentication logic
        if (usernameVal === VALID_USERNAME && passwordVal === VALID_PASSWORD) {
            feedbackMessage.textContent = "Login successful! Redirecting...";
            feedbackMessage.style.color = "#38f9d7";
            // Set login flag
            sessionStorage.setItem("isLoggedIn", "true");
            setTimeout(() => {
                window.location.href = "welcome.html";
            }, 1200);
        } else {
            feedbackMessage.textContent = "Invalid username or password.";
            feedbackMessage.style.color = "#ff4d4f";
            // Shake animation for feedback
            loginForm.classList.add("shake");
            setTimeout(() => loginForm.classList.remove("shake"), 500);
        }
    });

    // Optional: Add shake animation via JS if not in CSS
    loginForm.addEventListener("animationend", () => {
        loginForm.classList.remove("shake");
    });
});