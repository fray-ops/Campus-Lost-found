
let lostReports = [];

window.onload = function () {

    let description = document.getElementById("description");

    // Description Character Counter

    description.addEventListener("input", function () {

        let count = description.value.length;

        document.getElementById("desc_char_count").innerText =
            count + " / 200 characters";

    });


    // Reset Form Message

    document.getElementById("lost_property_form").addEventListener("reset", function () {

        document.getElementById("msg").innerText = "";

        document.getElementById("desc_char_count").innerText =
            "0 / 200 characters";

        resetFieldBorders();

    });

};


// Lost Form Validation

function validateLostForm(event) {

    event.preventDefault();

    resetFieldBorders();

    let itemName = document.getElementById("item_name");
    let category = document.getElementById("catagory");
    let description = document.getElementById("description");
    let location = document.getElementById("location");
    let date = document.getElementById("date");
    let time = document.getElementById("Time");
    let image = document.getElementById("item_image");

    let msg = document.getElementById("msg");


    // Item Name Check

    if (itemName.value.trim().length < 3) {

        showError(itemName, "Item name must be at least 3 characters.");

        return false;
    }


    // Category Check

    if (category.value === "") {

        showError(category, "Please select an item category.");

        return false;
    }


    // Description Check

    if (description.value.trim().length < 3 ||
        description.value.trim().length > 200) {

        showError(description, "Description must be between 3 and 200 characters.");

        return false;
    }


    // Location Check

    if (location.value === "") {

        showError(location, "Please select the last seen location.");

        return false;
    }


    // Date Check

    if (date.value === "") {

        showError(date, "Please select the loss date.");

        return false;
    }

    let today = new Date();

    let todayDate = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    if (date.value > todayDate) {

        showError(date, "Loss date cannot be in the future.");

        return false;
    }


    // Time Check

    if (time.value === "") {

        showError(time, "Please enter the approximate time.");

        return false;
    }


    // Image Check

    let imageName = "No image attached";

    if (image.files.length > 0) {

        let file = image.files[0];
        let fileName = file.name.toLowerCase();

        if (!fileName.endsWith(".jpg") &&
            !fileName.endsWith(".jpeg") &&
            !fileName.endsWith(".png")) {

            showError(image, "Only JPG and PNG images are allowed.");

            return false;
        }

        if (file.size > 5 * 1024 * 1024) {

            showError(image, "Image size must not exceed 5 MB.");

            return false;
        }

        imageName = file.name;

    }


    // Create New Report

    let newReport = {

        reportId: "LST-" + (3001 + lostReports.length),

        itemName: itemName.value.trim(),

        category: category.value,

        location: location.value,

        dateTime: date.value + " at " + time.value,

        image: imageName,

        status: "Active Search"

    };


    lostReports.push(newReport);


    // Success Message

    msg.style.color = "#137333";

    msg.innerText =
        "Report submitted successfully! Reference ID: " +
        newReport.reportId;


    // Show Report Table

    renderLostReportsTable();


    // Clear Form

    document.getElementById("lost_property_form").reset();

    return false;

}


// Show Error Message

function showError(input, message) {

    let msg = document.getElementById("msg");

    msg.style.color = "#d93025";

    msg.innerText = message;

    input.style.borderColor = "#d93025";

    input.focus();

}


// Reset Input Borders

function resetFieldBorders() {

    let ids = [
        "item_name",
        "catagory",
        "description",
        "location",
        "date",
        "Time",
        "item_image"
    ];

    for (let id of ids) {

        document.getElementById(id).style.borderColor = "#cbd5e1";

    }

}


// Search Validation

function validateSearch(event) {

    event.preventDefault();

    let searchInput = document.getElementById("search");

    let query = searchInput.value.trim();

    if (query === "") {

        alert("Please enter a keyword to search.");

        searchInput.style.borderColor = "#d93025";

        searchInput.focus();

        return false;
    }

    window.location.href =
        "items_browse.html?q=" + encodeURIComponent(query);

    return false;

}


// Display Submitted Reports

function renderLostReportsTable() {

    let mainBody = document.getElementById("main_body");

    let container = document.getElementById("lost_log_container");


    // Create Table Container

    if (!container) {

        container = document.createElement("div");

        container.id = "lost_log_container";

        mainBody.appendChild(container);

    }


    container.innerHTML = "<h3>Submitted Lost Property Reports</h3>";


    let table = document.createElement("table");


    // Table Heading

    let headers = [
        "Report ID",
        "Item Name",
        "Category",
        "Last Seen",
        "Loss Date/Time",
        "Status"
    ];

    let headerRow = document.createElement("tr");

    for (let heading of headers) {

        let th = document.createElement("th");

        th.innerText = heading;

        headerRow.appendChild(th);

    }

    table.appendChild(headerRow);


    // Table Data

    for (let item of lostReports) {

        let row = document.createElement("tr");

        let values = [
            item.reportId,
            item.itemName,
            item.category,
            item.location,
            item.dateTime,
            item.status
        ];

        for (let value of values) {

            let td = document.createElement("td");

            td.innerText = value;

            row.appendChild(td);

        }

        table.appendChild(row);

    }


    container.appendChild(table);

}
