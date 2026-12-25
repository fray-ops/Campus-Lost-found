
<?php
session_start();

require_once "../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: login.html");
    exit();
}

// Receive form data
$login_id = trim($_POST["login_id"] ?? "");
$password = $_POST["password"] ?? "";
$role = $_POST["role"] ?? "";

// Validate fields
if ($login_id === "" || $password === "" || $role === "") {
    die("All fields are required. <a href='login.html'>Go Back</a>");
}

// Only student login for now
if ($role !== "student") {
    die("Invalid role. <a href='login.html'>Go Back</a>");
}

// Find student by User ID or Email
$sql = "SELECT id, full_name, user_id, email, password, role
        FROM users
        WHERE (user_id = ? OR email = ?) AND role = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $login_id, $login_id, $role);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows === 1) {

    $user = $result->fetch_assoc();

    // Verify password
    if (password_verify($password, $user["password"])) {

        // Store user information in session
        session_regenerate_id(true);

        $_SESSION["user_id"] = $user["id"];
        $_SESSION["full_name"] = $user["full_name"];
        $_SESSION["student_id"] = $user["user_id"];
        $_SESSION["email"] = $user["email"];
        $_SESSION["role"] = $user["role"];

        $stmt->close();
        $conn->close();

        header("Location: ../Student/dashboard.php");
        exit();

    } else {
        echo "Incorrect ID/Email or Password.";
    }

} else {
    echo "Incorrect ID/Email or Password.";
}

$stmt->close();
$conn->close();
?>
