
var defaultUsers = [
    {username: "student", password: "student123", role: "student", page: "../Student/dashboard.html"},
    {username: "teacher", password: "teacher123", role: "teacher", page: "../teacher/faculty_dashboard.html"},
    {username: "security", password: "security123", role: "security", page: "../Security/security_dashboard.html"},
    {username: "admin", password: "admin123", role: "admin", page: "../Admin/admin_dashboard.html"}
];

var loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var username = document.getElementById("login-id").value.trim();
        var password = document.getElementById("login-password").value;
        var role = document.getElementById("login-role").value;
        var matchedUser = null;
        var message = document.getElementById("login-message");

        for (var i = 0; i < defaultUsers.length; i++) {
            if (username === defaultUsers[i].username &&
                password === defaultUsers[i].password &&
                role === defaultUsers[i].role) {
                matchedUser = defaultUsers[i];
                break;
            }
        }

        if (matchedUser === null) {
            message.textContent = "Incorrect username, password or user role.";
        } else {
            message.textContent = "";
            window.location.href = matchedUser.page;
        }
    });
}

var registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var password = document.getElementById("register-password").value;
        var confirmPassword = document.getElementById("confirm-password").value;

        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match.");
        } else {
            alert("Registration form is valid. Saving a real account requires a backend.");
            registerForm.reset();
        }
    });
}

var requestTokenButton = document.getElementById("request-token-button");

if (requestTokenButton) {
    requestTokenButton.addEventListener("click", function () {
        var email = document.getElementById("recovery-email");

        if (email.value === "") {
            alert("Please enter your institutional email.");
        } else if (email.checkValidity() === false) {
            alert("Please enter a valid email address.");
        } else {
            alert("Email accepted for this demonstration. A real reset token must be sent by a backend service.");
        }
    });
}

var recoveryForm = document.getElementById("recovery-form");

if (recoveryForm) {
    recoveryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var email = document.getElementById("recovery-email").value;
        var token = document.getElementById("security-token").value;
        var newPassword = document.getElementById("new-password").value;
        var confirmPassword = document.getElementById("confirm-new-password").value;

        if (email === "" || token === "" || newPassword === "" || confirmPassword === "") {
            alert("Please fill in all required fields.");
        } else if (newPassword !== confirmPassword) {
            alert("New Password and Confirm New Password do not match.");
        } else {
            alert("The form is valid. Real token verification and password update require a backend.");
            recoveryForm.reset();
        }
    });
}
