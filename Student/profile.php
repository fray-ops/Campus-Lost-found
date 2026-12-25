
<?php
session_start();

if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "student") {
    header("Location: ../login/login.html");
    exit();
}

require_once "../config/database.php";

$user_id = $_SESSION["user_id"];
$profile_message = "";

// Save profile information
if ($_SERVER["REQUEST_METHOD"] === "POST") {


    $full_name = trim($_POST["full_name"] ?? "");
    $department = $_POST["department"] ?? "";
    $phone_number = trim($_POST["phone_number"] ?? "");
    $email_alerts = isset($_POST["email_alerts"]) ? 1 : 0;

    $allowed_departments = [
        "Computer Science & Engineering (CSE)",
        "Electrical & Electronic Engineering (EEE)",
        "Business Administration (BBA)",
        "Architecture",
        "English"
    ];

    $clean_phone = preg_replace("/[\s-]/", "", $phone_number);

    if (strlen($full_name) < 3) {
        $profile_message = "Full name must be at least 3 characters.";
    }
    elseif (!in_array($department, $allowed_departments, true)) {
        $profile_message = "Please select a valid department.";
    }
    elseif (!preg_match("/^(?:\+8801|01)[3-9][0-9]{8}$/", $clean_phone)) {
        $profile_message = "Enter a valid Bangladesh phone number.";
    }
    else {

        try {
            $conn->begin_transaction();

            // Update student name
            $name_sql = "UPDATE users SET full_name = ? WHERE id = ?";
            $name_stmt = $conn->prepare($name_sql);
            $name_stmt->bind_param("si", $full_name, $user_id);
            $name_stmt->execute();
            $name_stmt->close();

            // Insert or update student profile
            $profile_sql = "INSERT INTO student_profiles
                (user_id, department, phone_number, email_alerts)
                VALUES (?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                department = VALUES(department),
                phone_number = VALUES(phone_number),
                email_alerts = VALUES(email_alerts)";

            $profile_stmt = $conn->prepare($profile_sql);
            $profile_stmt->bind_param(
                "issi",
                $user_id,
                $department,
                $clean_phone,
                $email_alerts
            );

            $profile_stmt->execute();
            $profile_stmt->close();

            $conn->commit();

            $_SESSION["full_name"] = $full_name;

            $profile_message = "Profile details saved successfully!";

        } catch (mysqli_sql_exception $e) {

            $conn->rollback();

            $profile_message = "Profile could not be saved. Please try again.";
        }
    }
}

// Get updated student information
$sql = "SELECT
            u.full_name,
            u.user_id,
            u.email,
            sp.department,
            sp.phone_number,
            sp.email_alerts
        FROM users u
        LEFT JOIN student_profiles sp ON u.id = sp.user_id
        WHERE u.id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();
$student = $result->fetch_assoc();

$stmt->close();

if (!$student) {
    die("Student information not found.");
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Profile &amp; Settings - Campus Lost and Found</title>
    <link rel="stylesheet" href="profile.css">
</head>

<body>

<header>
    <div id="header_text">
        <h1>Campus Lost &amp; Found</h1>
        <p>AIUB</p>
    </div>

    <form action="items_browse.php" method="get" onsubmit="return validateSearch(event)">
        <label for="search">Search</label>
        <input type="text" id="search" name="q" placeholder="Search lost item, bag, pen .....">
        <button id="submit" type="submit">Submit</button>
    </form>

    <nav id="header_navigation">
        <ul>
            <li><a href="dashboard.php">Notifications(1)</a></li>

            <li>
                <a href="profile.php" id="nav_username">
                    <?php echo htmlspecialchars($student["full_name"]); ?> (Student)
                </a>
            </li>

            <li><a href="../login/logout.php">Logout</a></li>
        </ul>
    </nav>
</header>

<div>

    <aside>
        <nav id="aside_navigation">
            <h1>Portal Navigation</h1>

            <ul>
                <li><a href="dashboard.php">Dashboard</a></li>
                <li><a href="items_browse.php">Browse Listing</a></li>
                <li><a href="report_lost.html">Report Lost Property</a></li>
                <li><a href="report_history.html">My Reports and Claims</a></li>
                <li><a href="profile.php">Profile &amp; Settings</a></li>
            </ul>
        </nav>

        <div id="aside_ex_text">
            <h4>Campus Security Desk</h4>
            <p>Location: Ground Floor, Building D <br> Helpline: +880 155******8</p>
        </div>
    </aside>

    <main id="main_body">

        <div id="main_head">
            <h1>Student Profile &amp; Account Settings</h1>
            <p>View your verified university credentials, update contact details, and manage account security.</p>
        </div>

        <div id="profile_container">

            <!-- Left Column: Student Identity Summary Card -->

            <div id="profile_card">

                <div class="avatar_circle" id="avatar_initials">
                    <?php
                    $parts = explode(" ", trim($student["full_name"]));
                    $initials = strtoupper(substr($parts[0], 0, 1));

                    if (isset($parts[1])) {
                        $initials .= strtoupper(substr($parts[1], 0, 1));
                    }

                    echo htmlspecialchars($initials);
                    ?>
                </div>

                <h2 id="display_fullname">
                    <?php echo htmlspecialchars($student["full_name"]); ?>
                </h2>

                <p class="role_badge">Verified AIUB Student</p>

                <div class="profile_meta">

                    <p>
                        <strong>Student ID:</strong>
                        <span id="display_id">
                            <?php echo htmlspecialchars($student["user_id"]); ?>
                        </span>
                    </p>

                    <p>
                        <strong>Department:</strong>
                        <span id="display_dept">
                            <?php echo htmlspecialchars($student["department"] ?? "Not added"); ?>
                        </span>
                    </p>

                    <p>
                        <strong>Institutional Email:</strong>
                        <span id="display_email">
                            <?php echo htmlspecialchars($student["email"]); ?>
                        </span>
                    </p>

                    <p>
                        <strong>Phone:</strong>
                        <span id="display_phone">
                            <?php echo htmlspecialchars($student["phone_number"] ?? "Not added"); ?>
                        </span>
                    </p>

                    <p>
                        <strong>Account Status:</strong> Active (Good Standing)
                    </p>

                </div>
            </div>


            <!-- Right Column: Edit Forms -->

            <div id="settings_column">

                <div class="settings_box">

                    <form id="profile_form" method="POST" action="profile.php" onsubmit="return updateStudentProfile(event)" novalidate>

                        <legend>Personal &amp; Contact Information</legend>

                        <div class="form_group">
                            <label for="full_name">
                                Full Name: <span class="required">*</span>
                            </label>

                            <input
                                type="text"
                                id="full_name"
                                name="full_name"
                                value="<?php echo htmlspecialchars($student["full_name"]); ?>"
                                required
                            >
                        </div>


                        <div class="form_group">
                            <label for="student_id">University Student ID:</label>

                            <input
                                type="text"
                                id="student_id"
                                name="student_id"
                                value="<?php echo htmlspecialchars($student["user_id"]); ?>"
                                readonly
                            >

                            <h6>Student ID is synced with AIUB records and cannot be edited manually.</h6>
                        </div>


                        <div class="form_group">
                            <label for="uni_email">Institutional Email:</label>

                            <input
                                type="email"
                                id="uni_email"
                                name="uni_email"
                                value="<?php echo htmlspecialchars($student["email"]); ?>"
                                readonly
                            >
                        </div>


                        <div class="form_group">
                            <label for="department">
                                Department: <span class="required">*</span>
                            </label>

                            <select id="department" name="department" required>

                                <option value="Computer Science & Engineering (CSE)"
                                    <?php echo ($student["department"] === "Computer Science & Engineering (CSE)") ? "selected" : ""; ?>>
                                    Computer Science &amp; Engineering (CSE)
                                </option>

                                <option value="Electrical & Electronic Engineering (EEE)"
                                    <?php echo ($student["department"] === "Electrical & Electronic Engineering (EEE)") ? "selected" : ""; ?>>
                                    Electrical &amp; Electronic Engineering (EEE)
                                </option>

                                <option value="Business Administration (BBA)"
                                    <?php echo ($student["department"] === "Business Administration (BBA)") ? "selected" : ""; ?>>
                                    Business Administration (BBA)
                                </option>

                                <option value="Architecture"
                                    <?php echo ($student["department"] === "Architecture") ? "selected" : ""; ?>>
                                    Architecture
                                </option>

                                <option value="English"
                                    <?php echo ($student["department"] === "English") ? "selected" : ""; ?>>
                                    English
                                </option>

                            </select>
                        </div>


                        <div class="form_group">
                            <label for="phone_number">
                                Contact Phone Number: <span class="required">*</span>
                            </label>

                            <input
                                type="tel"
                                id="phone_number"
                                name="phone_number"
                                value="<?php echo htmlspecialchars($student["phone_number"] ?? ""); ?>"
                                required
                            >
                        </div>


                        <div class="form_group checkbox_group">

                            <input
                                type="checkbox"
                                id="email_alerts"
                                name="email_alerts"
                                value="1"
                                <?php echo ($student["email_alerts"] ?? 1) == 1 ? "checked" : ""; ?>
                            >

                            <label for="email_alerts">
                                Receive instant match alerts when a found item matches my lost reports.
                            </label>

                        </div>


                       <p id="profile_msg" class="status_msg">
    <?php echo htmlspecialchars($profile_message); ?>
</p>

                        <div class="btn_row">
                            <button type="submit" id="btn_save_profile">
                                Save Profile Changes
                            </button>
                        </div>

                    </form>

                </div>

            </div>

        </div>

    </main>

</div>


<footer>
    <p>&copy; 2026 Campus Lost and Found Platform | American International University-Bangladesh (AIUB)</p>
    <p>CSC 3215 Web Technologies Project | Team <code>HTTP/1.1 200 OK</code></p>
</footer>

<script src="profile.js"></script>

</body>
</html>