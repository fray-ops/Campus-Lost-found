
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

    resetFieldBorders();

    let itemName = document.getElementById("item_name");
    let category = document.getElementById("catagory");
    let description = document.getElementById("description");
    let location = document.getElementById("location");
    let date = document.getElementById("date");
    let time = document.getElementById("Time");
    let image = document.getElementById("item_image");


    if (itemName.value.trim().length < 3) {

        event.preventDefault();

        showError(itemName, "Item name must be at least 3 characters.");

        return false;
    }


    if (category.value === "") {

        event.preventDefault();

        showError(category, "Please select an item category.");

        return false;
    }


    if (description.value.trim().length < 3 ||
        description.value.trim().length > 200) {

        event.preventDefault();

        showError(description, "Description must be between 3 and 200 characters.");

        return false;
    }


    if (location.value === "") {

        event.preventDefault();

        showError(location, "Please select the last seen location.");

        return false;
    }


    if (date.value === "") {

        event.preventDefault();

        showError(date, "Please select the loss date.");

        return false;
    }


    let today = new Date();

    let todayDate = today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    if (date.value > todayDate) {

        event.preventDefault();

        showError(date, "Loss date cannot be in the future.");

        return false;
    }


    if (time.value === "") {

        event.preventDefault();

        showError(time, "Please enter the approximate time.");

        return false;
    }


    if (image.files.length > 0) {

        let file = image.files[0];
        let fileName = file.name.toLowerCase();

        if (!fileName.endsWith(".jpg") &&
            !fileName.endsWith(".jpeg") &&
            !fileName.endsWith(".png")) {

            event.preventDefault();

            showError(image, "Only JPG and PNG images are allowed.");

            return false;
        }


        if (file.size > 5 * 1024 * 1024) {

            event.preventDefault();

            showError(image, "Image size must not exceed 5 MB.");

            return false;
        }

    }


    // Validation passed. Allow PHP form submission.

    document.getElementById("msg").innerText = "";

    return true;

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

    let searchInput = document.getElementById("search");

    let query = searchInput.value.trim();

    if (query === "") {

        event.preventDefault();

        alert("Please enter a keyword to search.");

        searchInput.style.borderColor = "#d93025";

        searchInput.focus();

        return false;
    }

    return true;

}
