
let lostReports = [];

window.onload = function () {

    let description = document.getElementById("description");

    description.addEventListener("input", function () {

        let count = description.value.length;

        document.getElementById("desc_char_count").innerText =
            count + " / 200 characters";

    });

    document.getElementById("lost_property_form").addEventListener("reset", function () {

        document.getElementById("msg").innerText = "";

        document.getElementById("desc_char_count").innerText =
            "0 / 200 characters";

        resetFieldBorders();

    });

};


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


    if (itemName.value.trim().length < 3) {

        showError(itemName, "Item name must be at least 3 characters.");

        return false;
    }


    if (category.value === "") {

        showError(category, "Please select an item category.");

        return false;
    }

    if (description.value.trim().length < 3 ||
        description.value.trim().length > 200) {

        showError(description, "Description must be between 3 and 200 characters.");

        return false;
    }

    if (location.value === "") {

        showError(location, "Please select the last seen location.");

        return false;
    }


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

    if (time.value === "") {

        showError(time, "Please enter the approximate time.");

        return false;
    }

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


    msg.style.color = "#137333";

    msg.innerText =
        "Report submitted successfully! Reference ID: " +
        newReport.reportId;


    renderLostReportsTable();



    document.getElementById("lost_property_form").reset();

    return false;

}



function showError(input, message) {

    let msg = document.getElementById("msg");

    msg.style.color = "#d93025";

    msg.innerText = message;

    input.style.borderColor = "#d93025";

    input.focus();

}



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

