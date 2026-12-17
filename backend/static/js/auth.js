// REGISTRATION DEMONSTRATION

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value;

        const email = document.getElementById("registerEmail").value;

        const password = document.getElementById("registerPassword").value;

        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match!");

            return;

        }

        if (password.length < 8) {

            alert("Password must contain at least 8 characters.");

            return;

        }

        // Do not store real passwords in localStorage.
        // Django will handle secure account creation.

        alert("Registration form validated! Backend registration is not connected yet.");

    });

}


// LOGIN DEMONSTRATION

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Login interface is working! Django authentication will be connected next.");

    });

}