
let submittedClaims = [];

window.onload = function () {
    setupLiveCharacterCounter();
    setupCancelConfirmation();
    setupSearchValidation();
};

function validateClaimForm(event) {
    event.preventDefault();

    resetInputBorders();

    let nameInput = document.getElementById("claimant_name");
    let idInput = document.getElementById("student_id");
    let phoneInput = document.getElementById("contact_phone");
    let descInput = document.getElementById("ownership_proof_desc");
    let fileInput = document.getElementById("proof_file");
    let termsInput = document.getElementById("verify_declaration");

    let nameVal = nameInput.value.trim();
    let idVal = idInput.value.trim();
    let phoneVal = phoneInput.value.trim();
    let descVal = descInput.value.trim();

    let msg = document.getElementById("msg");

    if (nameVal.length < 3) {
        showError(nameInput, msg, "Claimant name must be at least 3 characters long.");
        return false;
    }

    if (idVal.length !== 10 || idVal.charAt(2) !== "-" || idVal.charAt(8) !== "-") {
        showError(idInput, msg, "Student ID must follow the AIUB format (e.g., 24-57838-2).");
        return false;
    }

    let cleanPhone = phoneVal.replaceAll(" ", "").replaceAll("-", "");
    let phonePattern = /^(?:\+8801|01)[3-9]\d{8}$/;

    if (cleanPhone === "") {
        showError(phoneInput, msg, "Contact phone number is required.");
        return false;
    }

    if (!phonePattern.test(cleanPhone)) {
        showError(phoneInput, msg, "Enter a valid Bangladesh phone number.");
        return false;
    }

    if (descVal.length < 10) {
        showError(descInput, msg, "Please provide at least 10 characters of identifying details.");
        return false;
    }

    if (fileInput.files.length === 0) {
        showError(fileInput, msg, "Please upload a proof photo, receipt, or document.");
        return false;
    }

    let uploadedFile = fileInput.files[0];
    let fileName = uploadedFile.name.toLowerCase();

    let validFile =
        fileName.endsWith(".jpg") ||
        fileName.endsWith(".jpeg") ||
        fileName.endsWith(".png") ||
        fileName.endsWith(".pdf");

    if (!validFile) {
        showError(fileInput, msg, "Only JPG, PNG, or PDF files are accepted.");
        return false;
    }

    if (uploadedFile.size > 5 * 1024 * 1024) {
        showError(fileInput, msg, "File size must be below 5 MB.");
        return false;
    }

    if (!termsInput.checked) {
        showError(termsInput, msg, "You must accept the ownership declaration.");
        return false;
    }

    let newClaim = {
        claimId: "CLM-" + (1001 + submittedClaims.length),
        itemName: "Casio FX-991EX ClassWiz (#ITM-2026-101)",
        claimant: nameVal + " (" + idVal + ")",
        phone: phoneVal,
        proofFile: uploadedFile.name,
        status: "Pending Verification"
    };

    submittedClaims.push(newClaim);

    msg.style.color = "#137333";
    msg.innerText = "Claim submitted successfully! Reference ID: " +
        newClaim.claimId +
        ". Bring your AIUB ID card during physical verification.";

    renderClaimHistoryTable();

    phoneInput.value = "";
    descInput.value = "";
    fileInput.value = "";
    termsInput.checked = false;

    let counter = document.getElementById("desc_counter");

    if (counter) {
        counter.innerText = "Characters typed: 0 / 10 minimum";
        counter.style.color = "#64748b";
    }

    return false;
}

function showError(input, msg, errorText) {
    msg.style.color = "#d93025";
    msg.innerText = errorText;

    if (input.type !== "checkbox") {
        input.style.borderColor = "#d93025";
        input.focus();
    }
}

function resetInputBorders() {
    let ids = [
        "claimant_name",
        "student_id",
        "contact_phone",
        "ownership_proof_desc",
        "proof_file"
    ];

   for (let i = 0; i < ids.length; i++) {
    let element = document.getElementById(ids[i]);

    if (element) {
        element.style.borderColor = "#cbd5e1";
    }
}
}

function setupLiveCharacterCounter() {
    let descInput = document.getElementById("ownership_proof_desc");
    let counter = document.getElementById("desc_counter");

    if (!descInput || !counter) return;

    descInput.addEventListener("input", function () {
        let len = descInput.value.trim().length;

        counter.innerText = "Characters typed: " + len + " / 10 minimum";

        if (len >= 10) {
            counter.style.color = "#137333";
            descInput.style.borderColor = "#cbd5e1";
        } else {
            counter.style.color = "#64748b";
        }
    });
}

function setupCancelConfirmation() {
    let cancelBtn = document.querySelector(".btn_cancel");

    if (!cancelBtn) return;

    cancelBtn.addEventListener("click", function (event) {
        let phone = document.getElementById("contact_phone").value.trim();
        let desc = document.getElementById("ownership_proof_desc").value.trim();

        if (phone !== "" || desc !== "") {
            let leavePage = confirm(
                "You have unsaved claim details. Are you sure you want to cancel?"
            );

            if (!leavePage) {
                event.preventDefault();
            }
        }
    });
}

function setupSearchValidation() {
    let searchForm = document.querySelector("header form");

    if (!searchForm) return;

    searchForm.addEventListener("submit", function (event) {
        let searchInput = document.getElementById("search");

        if (searchInput.value.trim() === "") {
            event.preventDefault();
            alert("Please enter an item keyword to search.");
            searchInput.focus();
        }
    });
}


