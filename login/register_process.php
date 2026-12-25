
<?php
require_once "../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: register.html");
    exit();
}

// Receive form data
$full_name = trim($_POST["full_name"] ?? "");
$user_id = trim($_POST["user_id"] ?? "");
$email = trim($_POST["email"] ?? "");
$role = $_POST["role"] ?? "";
$password = $_POST["password"] ?? "";
$confirm_password = $_POST["confirm_password"] ?? "";

// Validate required fields
if (
    $full_name === "" ||
    $user_id === "" ||
    $email === "" ||
    $password === "" ||
    $confirm_password === ""
) {
    die("All fields are required. <a href='register.html'>Go Back</a>");
}

// Only student registration is allowed
if ($role !== "student") {
    die("Invalid role. <a href='register.html'>Go Back</a>");
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("Invalid email address. <a href='register.html'>Go Back</a>");
}

// Password validation
if (strlen($password) < 6) {
    die("Password must be at least 6 characters. <a href='register.html'>Go Back</a>");
}

if ($password !== $confirm_password) {
    die("Passwords do not match. <a href='register.html'>Go Back</a>");
}

// Check duplicate User ID or Email
$check_sql = "SELECT id FROM users WHERE user_id = ? OR email = ?";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("ss", $user_id, $email);
$check_stmt->execute();
$check_result = $check_stmt->get_result();

if ($check_result->num_rows > 0) {
    $check_stmt->close();
    die("User ID or Email already exists. <a href='register.html'>Go Back</a>");
}

$check_stmt->close();

// Hash password
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

// Insert new student
$insert_sql = "INSERT INTO users (full_name, user_id, email, role, password)
               VALUES (?, ?, ?, ?, ?)";

$insert_stmt = $conn->prepare($insert_sql);
$insert_stmt->bind_param(
    "sssss",
    $full_name,
    $user_id,
    $email,
    $role,
    $hashed_password
);

if ($insert_stmt->execute()) {
    echo "Registration successful!<br>";
    echo "<a href='login.html'>Go to Login</a>";
} else {
    echo "Registration failed. Please try again.";
}

$insert_stmt->close();
$conn->close();
?>
