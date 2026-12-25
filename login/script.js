
var defaultUsers = [
    {username: "student", password: "student123", role: "student", page: "../Student/dashboard.php"},
    {username: "teacher", password: "teacher123", role: "teacher", page: "../teacher/faculty_dashboard.html"},
    {username: "security", password: "security123", role: "security", page: "../Security/security_dashboard.html"},
    {username: "admin", password: "admin123", role: "admin", page: "../Admin/admin_dashboard.html"}
];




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
