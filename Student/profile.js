
function updateStudentProfile(event) {

    console.log("FORM SUBMIT FUNCTION CALLED");
    console.log("Form method:", event.target.method);

    let nameInput = document.getElementById("full_name");
    let phoneInput = document.getElementById("phone_number");
    let msg = document.getElementById("profile_msg");

    nameInput.style.borderColor = "#cbd5e1";
    phoneInput.style.borderColor = "#cbd5e1";
    msg.style.color = "#d93025";

    let nameVal = nameInput.value.trim();
    let phoneVal = phoneInput.value.trim();

    if (nameVal.length < 3) {
        event.preventDefault();

        msg.innerText = "Full name must be at least 3 characters long.";
        nameInput.style.borderColor = "#d93025";
        nameInput.focus();

        return false;
    }

    let cleanPhone = phoneVal.replace(/[\s-]/g, "");
    let bdPhonePattern = /^(?:\+8801|01)[3-9]\d{8}$/;

    if (!bdPhonePattern.test(cleanPhone)) {
        event.preventDefault();

        msg.innerText = "Enter a valid Bangladesh phone number.";
        phoneInput.style.borderColor = "#d93025";
        phoneInput.focus();

        return false;
    }

    console.log("Validation Passed. Submitting Form...");

    return true;
}


function validateSearch(event) {

    let searchInput = document.getElementById("search");

    if (searchInput && searchInput.value.trim() === "") {
        event.preventDefault();

        alert("Please enter an item keyword to search.");

        searchInput.style.borderColor = "#d93025";
        searchInput.focus();

        return false;
    }

    return true;
}


console.log("NEW PROFILE JS LOADED");
