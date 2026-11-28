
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

    let cleanPhone = phoneVal.replace(/[\s-]/g, "");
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

    for (let id of ids) {
        let element = document.getElementById(id);

        if (element) {
            element.style.borderColor = "#cbd5e1";
        }
    }
}

function setupLiveCharacterCounter() {
    let descInput = document.getElementById("ownership_proof_desc");

    if (!descInput) return;

    let counter = document.createElement("p");

    counter.id = "desc_counter";
    counter.style.fontSize = "12px";
    counter.style.color = "#64748b";
    counter.style.marginTop = "4px";
    counter.innerText = "Characters typed: 0 / 10 minimum";

    descInput.parentNode.appendChild(counter);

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

function renderClaimHistoryTable() {
    let mainBody = document.getElementById("main_body");
    let container = document.getElementById("submitted_claims_box");

    if (!container) {
        container = document.createElement("div");
        container.id = "submitted_claims_box";
        container.style.marginTop = "28px";
        container.style.backgroundColor = "#ffffff";
        container.style.border = "1px solid #e2e8f0";
        container.style.borderRadius = "10px";
        container.style.padding = "24px";

        mainBody.appendChild(container);
    }

    container.innerHTML = "";

    let title = document.createElement("h3");
    title.innerText = "Submitted Ownership Claims (Session Log)";
    title.style.fontSize = "17px";
    title.style.color = "#0f172a";
    title.style.marginBottom = "12px";

    container.appendChild(title);

    let table = document.createElement("table");

    table.style.width = "100%";
    table.style.borderCollapse = "collapse";
    table.style.fontSize = "13px";

    let headRow = document.createElement("tr");

    let headers = [
        "Claim ID",
        "Item",
        "Claimant",
        "Phone",
        "Proof File",
        "Status"
    ];

    for (let h of headers) {
        let th = document.createElement("th");

        th.innerText = h;
        th.style.backgroundColor = "#f1f5f9";
        th.style.color = "#1e293b";
        th.style.padding = "10px 12px";
        th.style.textAlign = "left";
        th.style.border = "1px solid #cbd5e1";

        headRow.appendChild(th);
    }

    table.appendChild(headRow);

    for (let claim of submittedClaims) {
        let tr = document.createElement("tr");

        let values = [
            claim.claimId,
            claim.itemName,
            claim.claimant,
            claim.phone,
            claim.proofFile,
            claim.status
        ];

        for (let value of values) {
            let td = document.createElement("td");

            td.innerText = value;
            td.style.padding = "10px 12px";
            td.style.border = "1px solid #e2e8f0";
            td.style.color = "#334155";

            tr.appendChild(td);
        }

        table.appendChild(tr);
    }

    container.appendChild(table);
}
