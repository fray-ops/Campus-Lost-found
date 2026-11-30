
let currentTab = "reports";

window.onload = function () {

    updateTabButtons();
    renderActiveTab();
};


function switchHistoryTab(tabName) {

    currentTab = tabName;

    document.getElementById("action_msg").innerText = "";

    updateTabButtons();
    renderActiveTab();
}


function updateTabButtons() {

    let reportCount = document.querySelectorAll("#report_table_body tr").length;
    let claimCount = document.querySelectorAll("#claim_table_body tr").length;

    document.getElementById("report_count").innerText = reportCount;
    document.getElementById("claim_count").innerText = claimCount;

    let btnReports = document.getElementById("tab_reports");
    let btnClaims = document.getElementById("tab_claims");

    if (currentTab === "reports") {

        btnReports.classList.add("active_tab");
        btnClaims.classList.remove("active_tab");

        document.getElementById("table_section_title").innerText =
            "Submitted Property Reports";

    } else {

        btnClaims.classList.add("active_tab");
        btnReports.classList.remove("active_tab");

        document.getElementById("table_section_title").innerText =
            "Submitted Ownership Verification Claims";
    }
}


function renderActiveTab() {

    let reportsContainer = document.getElementById("reports_table_container");
    let claimsContainer = document.getElementById("claims_table_container");

    if (currentTab === "reports") {

        reportsContainer.style.display = "block";
        claimsContainer.style.display = "none";

    } else {

        reportsContainer.style.display = "none";
        claimsContainer.style.display = "block";
    }
}


function withdrawClaim(claimId) {

    let answer = confirm("Withdraw ownership claim " + claimId + "?");

    if (answer === false) {
        return;
    }

    let rows = document.querySelectorAll("#claim_table_body tr");

    for (let row of rows) {

        if (row.cells[0].innerText === claimId) {
            row.remove();
            break;
        }
    }

    updateTabButtons();

    let claimCount = document.querySelectorAll("#claim_table_body tr").length;

    if (claimCount === 0) {

        document.getElementById("claims_table").style.display = "none";
        document.getElementById("no_claims_msg").style.display = "block";
    }

    let msg = document.getElementById("action_msg");

    msg.style.color = "#d93025";
    msg.innerText = "Claim " + claimId + " has been withdrawn.";
}


function validateSearch(event) {

    let searchInput = document.getElementById("search");

    if (searchInput.value.trim() === "") {

        event.preventDefault();

        alert("Please enter an item keyword to search.");

        searchInput.style.borderColor = "#d93025";
        searchInput.focus();

        return false;
    }

    return true;
}
