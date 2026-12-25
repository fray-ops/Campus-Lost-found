<?php
session_start();

// Check whether student is logged in
if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "student") {
    header("Location: ../login/login.html");
    exit();
}

$student_name = $_SESSION["full_name"];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>User Dashboard - Campus Lost and Found</title>
    <link rel="stylesheet" href="dashboard.css">
</head>

<body>

    <header>
        <div id="header_text">
            <h1>Campus Lost &amp; Found</h1>
            <p>AIUB</p>
        </div>

        <form action="items_browse.html" method="get"
              onsubmit="return handleDashboardSearch(event)">

            <label for="search">Search</label>
            <input type="text" id="search" name="q"
                   placeholder="Search lost item, bag, pen .....">

            <button id="submit" type="submit">Submit</button>
        </form>

        <nav id="header_navigation">
            <ul>
               <li><a href="#" id="notificationLink">Notifications(0)</a></li>
               <li><a href="profile.php"><?php echo htmlspecialchars($student_name); ?> (Student)</a></li>
                <li><a href="../login/logout.php">Logout</a></li>
            </ul>
        </nav>
    </header>

    <div>

        <aside>
            <nav id="aside_nevigation">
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
                <p>
                    Location: Ground Floor, Building D <br>
                    Helpline: +880 155******8
                </p>
            </div>
        </aside>

        <main id="main_body">

            <div id="welcome_text">
                <h1>Welcome Back, <?php echo htmlspecialchars($student_name); ?></h1>

                <p>
                    Manage your reported lost properties, track submitted
                    claims, and read campus recovery alerts.
                </p>
            </div>

            

            <div id="Activity_Overview">

                <div id="active_lost_reports">
                    <h2>Active Lost Reports</h2>
                    <h1>05</h1>
                    <p>Items Waiting for identification</p>
                </div>

                <div id="items_recovered">
                    <h2>Items Recovered</h2>
                    <h1>00</h1>
                    <p>Handed over and resolved</p>
                </div>

            </div>

            

            <div id="SCA">
                <h1>System &amp; Campus Announcements</h1>

                <div id="Anousement">
                    <h2>Security Office Central Locker Handover Routine</h2>

                    <h6>
                        Published: 28 October 2026 |
                        Source: Security Office Administration
                    </h6>

                    <p>
                        All items recovered from Building D and the
                        University Cafeteria during the midterm examination
                        week will be archived at the Central Security Vault
                        by 5:00 PM every Thursday. Please ensure your claims
                        are submitted online with matching ID verification
                        before visiting the desk.
                    </p>
                </div>
            </div>

            

            <div id="PCN">
                <h1>Pending Claim Notifications</h1>

                <div id="notification">
                    <h1>
                        System Match Alert: Scientific Calculator (Casio fx-991EX)
                    </h1>

                    <h6>Logged: 2 Nov 2026</h6>

                    <p>
                        Note: "A found item reported in Room D-204 matches
                        your lost listing criteria."
                    </p>

                    <a href="#">
                        <button id="btnItemBrowse">Inspect Match</button>
                    </a>
                </div>
            </div>

        </main>

    </div>

    <footer>
        <p>
            &copy; 2026 Campus Lost and Found Platform |
            American International University-Bangladesh (AIUB)
        </p>

        <p>
            CSC 3215 Web Technologies Project |
            Team <code>HTTP/1.1 200 OK</code>
        </p>
    </footer>

    <script src="dashboard.js"></script>

</body>
</html>
