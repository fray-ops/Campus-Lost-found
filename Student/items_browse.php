<?php
session_start();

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
        <title>Report Found Property - Campus Lost and Found</title>
        <link rel="stylesheet" href="items_browse.css">
    </head>
    <body>
        <header>
            <div id="header_text">
                <h1>Campus Lost &amp; Found</h1>
                <p>AIUB</p>
            </div>

            <form action="#" method="get" onsubmit="return filterListings(event)">
                <label for="search">Search</label>
                <input type="text" id="search" name="q" placeholder="Search lost item, bag, pen .....">
                <button id="submit" type="submit">Submit</button>
            </form>

            <nav id="header_navigation">
                <ul>
                    <li><a href="#">Notifications(0)</a></li>
                   <li><a href="profile.html"><?php echo htmlspecialchars($student_name); ?> (Student)</a></li>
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
        <li><a href="#">Browse Listing</a></li>
        <li><a href="report_lost.html">Report Lost Property</a></li>
        <li><a href="report_history.html">My Reports and Claims</a></li>
        <li><a href="profile.html">Profile &amp; Settings</a></li>
    </ul>
</nav>
                <div id="aside_ex_text">
                    <h4>Campus Security Desk</h4>
                    <p>Location: Ground Floor, Building D <br> Helpline: +880 155******8 </p>
                </div>
            </aside>
            <main id="main_body">
                <div class="page-header">
                    <h2>Browse Active Listings</h2>
                    <p>Filter or search through all verified items reported lost or found across campus.</p>
                </div>

                <div>
                    <form class="filter_form" action="items_browse.html" method="get" onsubmit="return filterListings(event)">
                        <div class="form_group">
                            <label for="filter_category">Category</label>
                            <select id="filter_category" name="category">
                                <option value="">All Categories</option>
                                <option value="electronics">Electronics</option>
                                <option value="accessories">Bags &amp; Wallets</option>
                                <option value="documents">Documents &amp; Student IDs</option>
                                <option value="stationery">Books &amp; Stationery</option>
                                <option value="keys">Keys &amp; Small Items</option>
                            </select>
                        </div>

                        <div class="form_group">
                            <label for="filter_location">Campus Location</label>
                            <select id="filter_location" name="location">
                                <option value="">All Campus Locations</option>
                                <option value="building-d">Building D</option>
                                <option value="central-library">Central Library</option>
                                <option value="cafeteria">Main Cafeteria</option>
                                <option value="annex">Annex 1 - 3</option>
                                <option value="basement">Basement Parking Area</option>
                            </select>
                        </div>

                        <div class="filter_actions">
                            <button type="submit" class="btn_submit">Apply</button>
                            <a href="items_browse.html" class="btn_reset" onclick="return resetFilters(event)">Reset</a>
                        </div>
                    </form>
                </div>

                <div class="catalog-stats">
                    <span>Showing <strong>6</strong> active items</span>
                    <span>Sorted by: <strong>Most Recent</strong></span>
                </div>

                <div id="itemGrid">
                    <div class="item-card">
                        <div class="card-img-wrapper"><h1>Calculator</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">Casio FX-991EX ClassWiz</h3>
                            <div class="item-meta">
                                <div>Category: <span>Electronics</span></div>
                                <div>Location: <span>Building D, Room 204</span></div>
                                <div>Date: <span>27 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Black scientific calculator with solar panel and silver buttons. Left on study bench.</p>
                            <div class="card-actions">
                                <a href="claim_item.html?id=101" class="btn btn-primary">Claim Item</a>
                            </div>
                        </div>
                    </div>

                    <div class="item-card">
                          <span class="status-badge badge-claimed">CLAIMED</span>
                        <div class="card-img-wrapper"><h1>Backpack</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">Navy Blue Backpack</h3>
                            <div class="item-meta">
                                <div>Category: <span>Bags &amp; Wallets</span></div>
                                <div>Location: <span>Main Cafeteria</span></div>
                                <div>Date: <span>26 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Contains midterm lecture notes, water bottle, and student notebooks.</p>
                            <div class="card-actions">
                                <button type="button" class="btn btn-withdraw" onclick="withdrawListing(this)">Withdraw</button>
                            </div>
                        </div>
                    </div>

                    <div class="item-card">
                        <div class="card-img-wrapper"><h1>Student ID Card</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">AIUB Student ID Card</h3>
                            <div class="item-meta">
                                <div>Category: <span>Documents &amp; IDs</span></div>
                                <div>Location: <span>Library 3rd Floor</span></div>
                                <div>Date: <span>28 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Deposited at the central reception desk. Verified student photo on badge.</p>
                            <div class="card-actions">
                                <a href="claim_item.html?id=103" class="btn btn-primary">Claim Item</a>
                            </div>
                        </div>
                    </div>

                    <div class="item-card">
                        <div class="card-img-wrapper"><h1>HP 65W Blue-Pin Charger</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">HP 65W Blue-Pin Charger</h3>
                            <div class="item-meta">
                                <div>Category: <span>Electronics</span></div>
                                <div>Location: <span>Annex 2 Lab Room</span></div>
                                <div>Date: <span>25 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Genuine HP laptop adapter with standard 3-pin power cord attached.</p>
                            <div class="card-actions">
                                <a href="claim_item.html?id=104" class="btn btn-primary">Claim Item</a>
                            </div>
                        </div>
                    </div>

                    <div class="item-card">
                          <span class="status-badge badge-claimed">CLAIMED</span>
                        <div class="card-img-wrapper"><h1>Motorbike Key with Red Tag</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">Motorbike Key with Red Tag</h3>
                            <div class="item-meta">
                                <div>Category: <span>Keys &amp; Small Items</span></div>
                                <div>Location: <span>Basement Parking</span></div>
                                <div>Date: <span>28 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Single bike ignition key with red nylon strap and silver tag.</p>
                            <div class="card-actions">
                                <button type="button" class="btn btn-withdraw" onclick="withdrawListing(this)">Withdraw</button>
                            </div>
                        </div>
                    </div>

                    <div class="item-card">
                        <div class="card-img-wrapper"><h1>Algorithms Study Notebook</h1></div>
                        <div class="card-body">
                            <h3 class="item-title">Algorithms Study Notebook</h3>
                            <div class="item-meta">
                                <div>Category: <span>Books &amp; Stationery</span></div>
                                <div>Location: <span>Building D, Room 101</span></div>
                                <div>Date: <span>29 Oct 2026</span></div>
                            </div>
                            <p class="item-description">Hardcover spiral notepad with handwriting notes on Trees &amp; Graphs.</p>
                            <div class="card-actions">
                                <a href="claim_item.html?id=106" class="btn btn-primary">Claim Item</a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
        <footer>
            <p>&copy; 2026 Campus Lost and Found Platform | American International University-Bangladesh (AIUB)</p>
            <p>CSC 3215 Web Technologies Project | Team <code>HTTP/1.1 200 OK</code></p>
        </footer>
        <script src="items_browse.js"></script>
    </body>
</html>
