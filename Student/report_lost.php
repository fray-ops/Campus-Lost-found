
<?php

session_start();

if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "student") {
    header("Location: ../login/login.html");
    exit();
}

require_once "../config/database.php";

$user_id = $_SESSION["user_id"];

$message = "";
$message_type = "";


// Process form submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $item_name = trim($_POST["item_name"] ?? "");
    $category = trim($_POST["category"] ?? "");
    $description = trim($_POST["description"] ?? "");
    $location = trim($_POST["location"] ?? "");
    $loss_date = $_POST["loss_date"] ?? "";
    $loss_time = $_POST["loss_time"] ?? "";

    $allowed_categories = [
        "Electronics",
        "Bags & Wallets",
        "Documents & IDs",
        "Books & Stationery",
        "Clothing & Accessories",
        "Keys",
        "Other"
    ];

    $allowed_locations = [
        "Annex 1",
        "Annex 2",
        "Annex 3",
        "Annex 4",
        "Annex 5",
        "Annex 6",
        "Annex 7",
        "Annex 8",
        "Annex 9",
        "Library",
        "Cafeteria",
        "Sports Field",
        "Basement Parking",
        "Building C",
        "Building D"
    ];

    $uploaded_image_path = null;


    // Server-side validation

    if (strlen($item_name) < 3) {

        $message = "Item name must be at least 3 characters.";

    }
    elseif (!in_array($category, $allowed_categories, true)) {

        $message = "Please select a valid category.";

    }
    elseif (strlen($description) < 3 || strlen($description) > 200) {

        $message = "Description must be between 3 and 200 characters.";

    }
    elseif (!in_array($location, $allowed_locations, true)) {

        $message = "Please select a valid campus location.";

    }
    elseif (
        !preg_match('/^\d{4}-\d{2}-\d{2}$/', $loss_date) ||
        !checkdate(
            (int)substr($loss_date, 5, 2),
            (int)substr($loss_date, 8, 2),
            (int)substr($loss_date, 0, 4)
        )
    ) {

        $message = "Please enter a valid loss date.";

    }
    elseif ($loss_date > date("Y-m-d")) {

        $message = "Loss date cannot be in the future.";

    }
    elseif (
        !preg_match('/^\d{2}:\d{2}$/', $loss_time) ||
        (int)substr($loss_time, 0, 2) > 23 ||
        (int)substr($loss_time, 3, 2) > 59
    ) {

        $message = "Please enter a valid approximate time.";

    }
    else {

        try {

            // Handle optional image upload

            if (
                isset($_FILES["item_image"]) &&
                $_FILES["item_image"]["error"] !== UPLOAD_ERR_NO_FILE
            ) {

                $image = $_FILES["item_image"];

                if ($image["error"] !== UPLOAD_ERR_OK) {

                    throw new Exception("Image upload failed. Please try again.");

                }

                if ($image["size"] > 5 * 1024 * 1024) {

                    throw new Exception("Image size must not exceed 5 MB.");

                }

                $image_info = getimagesize($image["tmp_name"]);

                if ($image_info === false) {

                    throw new Exception("Please upload a valid image.");

                }

                $mime_type = $image_info["mime"];

                $allowed_mime_types = [
                    "image/jpeg" => "jpg",
                    "image/png" => "png"
                ];

                if (!isset($allowed_mime_types[$mime_type])) {

                    throw new Exception("Only JPG and PNG images are allowed.");

                }

                // Create upload folder if it does not exist

                $upload_directory = __DIR__ . "/uploads/lost_items/";

                if (!is_dir($upload_directory)) {

                    if (!mkdir($upload_directory, 0755, true)) {
                        throw new Exception("Could not create image upload folder.");
                    }

                }

                // Generate a unique image name

                $new_image_name = bin2hex(random_bytes(16)) .
                    "." . $allowed_mime_types[$mime_type];

                $destination = $upload_directory . $new_image_name;

                if (!move_uploaded_file($image["tmp_name"], $destination)) {

                    throw new Exception("Could not save the uploaded image.");

                }

                $uploaded_image_path = "uploads/lost_items/" . $new_image_name;

            }


            // Insert report into database

            $sql = "INSERT INTO lost_reports
                    (
                        user_id,
                        item_name,
                        category,
                        description,
                        location,
                        loss_date,
                        loss_time,
                        image_path
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

            $stmt = $conn->prepare($sql);

            $stmt->bind_param(
                "isssssss",
                $user_id,
                $item_name,
                $category,
                $description,
                $location,
                $loss_date,
                $loss_time,
                $uploaded_image_path
            );

            $stmt->execute();


            // Get newly created report ID

            $report_id = $stmt->insert_id;

            $stmt->close();

            $message_type = "success";

            $message = "Report submitted successfully! Reference ID: LST-" . $report_id;

        }
        catch (Throwable $e) {

            // Remove uploaded image if database insertion fails

            if (
                $uploaded_image_path !== null &&
                file_exists(__DIR__ . "/" . $uploaded_image_path)
            ) {

                unlink(__DIR__ . "/" . $uploaded_image_path);

            }

            error_log("Lost report error: " . $e->getMessage());

            $message_type = "error";

            $message = "Report could not be submitted. Please try again.";

        }

    }

    if ($message !== "" && $message_type === "") {
        $message_type = "error";
    }

}
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Report Lost Property - Campus Lost and Found</title>
    <link rel="stylesheet" href="report_lost.css">
</head>

<body>

    <header>

        <div id="header_text">
            <h1>Campus Lost &amp; Found</h1>
            <p>AIUB</p>
        </div>

        <form action="items_browse.php" method="get"
              onsubmit="return validateSearch(event)">

            <label for="search">Search</label>

            <input type="text" id="search" name="q"
                   placeholder="Search lost item, bag, pen .....">

            <button id="submit" type="submit">Submit</button>

        </form>

        <nav id="header_navigation">
            <ul>
                <li><a href="dashboard.php">Notifications(0)</a></li>

                <li>
                    <a href="profile.php">
                        <?php echo htmlspecialchars($_SESSION["full_name"]); ?> (Student)
                    </a>
                </li>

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
                    <li><a href="report_lost.php">Report Lost Property</a></li>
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

            <div id="main_head">

                <h1>File a Lost Property Report</h1>

                <p>
                    Submit verified details to help campus security and
                    fellow students locate your misplaced belongings.
                </p>

            </div>


            <div id="lost_form">

                <div id="form_title">
                    Report Lost
                </div>


                <form id="lost_property_form"
                      method="POST"
                      action="report_lost.php"
                      enctype="multipart/form-data"
                      onsubmit="return validateLostForm(event)"
                      novalidate>

                    <h3>Item Identification Details</h3>


                    <div id="lostProperty">

                        <label for="item_name">Item Name:</label>

                        <input type="text" id="item_name"
                               name="item_name"
                               placeholder="e.g., Casio FX-991EX Calculator">

                        <br><br>


                        <label for="catagory">Category:</label>

                        <select id="catagory" name="category">

                            <option value="">-- Select a Category --</option>

                            <option value="Electronics">
                                Electronics (Laptops, Phones, Chargers, Calculators)
                            </option>

                            <option value="Bags & Wallets">
                                Bags &amp; Wallets (Backpacks, Purses)
                            </option>

                            <option value="Documents & IDs">
                                Documents &amp; Student/Faculty IDs
                            </option>

                            <option value="Books & Stationery">
                                Books, Notebooks &amp; Stationery
                            </option>

                            <option value="Clothing & Accessories">
                                Clothing &amp; Accessories (Watches, Glasses)
                            </option>

                            <option value="Keys">
                                Keys &amp; Locker Access Tokens
                            </option>

                            <option value="Other">
                                Other Personal Possessions
                            </option>

                        </select>

                        <br><br>


                        <label for="description">
                            Description (Distinct Features):
                        </label>

                        <textarea id="description"
                                  name="description"
                                  maxlength="200"
                                  placeholder="Write color, brand, stickers or other identifiable marks..."></textarea>

                        <p id="desc_char_count">0 / 200 characters</p>

                        <h6>
                            Mention identifiable marks without giving away secret passwords/codes.
                        </h6>

                        <br><br>


                        <label for="location">Last Seen Campus Location:</label>

                        <select id="location" name="location">

                            <option value="">-- Select Campus Location --</option>

                            <option value="Annex 1">Annex 1</option>
                            <option value="Annex 2">Annex 2</option>
                            <option value="Annex 3">Annex 3</option>
                            <option value="Annex 4">Annex 4</option>
                            <option value="Annex 5">Annex 5</option>
                            <option value="Annex 6">Annex 6</option>
                            <option value="Annex 7">Annex 7</option>
                            <option value="Annex 8">Annex 8</option>
                            <option value="Annex 9">Annex 9</option>
                            <option value="Library">Central Library</option>
                            <option value="Cafeteria">Campus Main Cafeteria</option>
                            <option value="Sports Field">Football Field</option>
                            <option value="Basement Parking">Basement Parking Area</option>
                            <option value="Building C">Building C</option>
                            <option value="Building D">Building D (Classrooms &amp; Security Desk)</option>

                        </select>

                    </div>


                    <br><br>


                    <div id="lostTimeDate">

                        <div>
                            <label for="date">Loss Date:</label>
                            <input type="date" id="date" name="loss_date">
                        </div>

                        <div>
                            <label for="Time">Approximate Time:</label>
                            <input type="time" id="Time" name="loss_time">
                        </div>

                    </div>


                    <br><br>


                    <div class="form-group">

                        <label for="item_image">
                            Upload Item Reference Image:
                        </label>

                        <div class="file-upload-box">

                            <input type="file" id="item_image"
                                   name="item_image"
                                   accept=".jpg,.jpeg,.png">

                            <p class="file-instructions">
                                Supported formats: JPG, PNG (Max file size: 5MB).
                            </p>

                        </div>

                    </div>


                    <p id="msg" class="status_msg"
                       style="color: <?php echo $message_type === 'success' ? '#137333' : '#d93025'; ?>;">
                        <?php echo htmlspecialchars($message); ?>
                    </p>


                    <div id="fbutton">

                        <button type="submit">Submit</button>

                        <button type="reset">Reset</button>

                    </div>

                </form>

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


    <script src="report_lost.js"></script>

</body>
</html>
