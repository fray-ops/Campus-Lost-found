
let myReports = [
    {
        reportId: "RPT-2026-014",
        itemName: "Casio FX-991EX ClassWiz",
        category: "Electronics",
        location: "Building D, Room 204",
        date: "27 Oct 2026",
        status: "In Custody"
    },
    {
        reportId: "RPT-2026-011",
        itemName: "Navy Blue Backpack",
        category: "Bags & Wallets",
        location: "Main Cafeteria",
        date: "26 Oct 2026",
        status: "In Custody"
    },
    {
        reportId: "RPT-2026-008",
        itemName: "AIUB Student ID Card",
        category: "Documents & IDs",
        location: "Library 3rd Floor",
        date: "24 Oct 2026",
        status: "In Custody"
    },
    {
        reportId: "RPT-2026-003",
        itemName: "Algorithms Study Notebook",
        category: "Books & Stationery",
        location: "Building D, Room 101",
        date: "18 Oct 2026",
        status: "Resolved"
    }
];

let myClaims = [
    {
        claimId: "CLM-1001",
        itemId: "#ITM-2026-101",
        itemName: "Casio FX-991EX ClassWiz",
        submittedDate: "28 Oct 2026",
        status: "Pending Verification"
    },
    {
        claimId: "CLM-0987",
        itemId: "#ITM-2026-074",
        itemName: "Black Steel Water Flask",
        submittedDate: "15 Oct 2026",
        status: "Approved"
    }
];

let currentTab = "reports";

window.onload = function () {
    let params = new URLSearchParams(window.location.search);

    if (params.get("tab") === "claims") {
        currentTab = "claims";
    }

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
    document.getElementById("report_count").innerText = myReports.length;
    document.getElementById("claim_count").innerText = myClaims.length;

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

        renderReportsTable();

    } else {
        reportsContainer.style.display = "none";
        claimsContainer.style.display = "block";

        renderClaimsTable();
    }
}


function renderReportsTable() {
    let tableBody = document.getElementById("report_table_body");
    let table = document.getElementById("reports_table");
    let noReportsMsg = document.getElementById("no_reports_msg");

    tableBody.innerHTML = "";

    if (myReports.length === 0) {
        table.style.display = "none";
        noReportsMsg.style.display = "block";
        return;
    }

    table.style.display = "table";
    noReportsMsg.style.display = "none";

    for (let r of myReports) {
        let tr = document.createElement("tr");

        let cells = [
            r.reportId,
            r.itemName,
            r.category,
            r.location,
            r.date
        ];

        for (let val of cells) {
            let td = document.createElement("td");
            td.innerText = val;
            tr.appendChild(td);
        }

        let tdStatus = document.createElement("td");
        let statusSpan = document.createElement("span");

        statusSpan.innerText = r.status;

        statusSpan.className = r.status === "Resolved"
            ? "badge badge_resolved"
            : "badge badge_pending";

        tdStatus.appendChild(statusSpan);
        tr.appendChild(tdStatus);

        tableBody.appendChild(tr);
    }
}


function renderClaimsTable() {
    let tableBody = document.getElementById("claim_table_body");
    let table = document.getElementById("claims_table");
    let noClaimsMsg = document.getElementById("no_claims_msg");

    tableBody.innerHTML = "";

    if (myClaims.length === 0) {
        table.style.display = "none";
        noClaimsMsg.style.display = "block";
        return;
    }

    table.style.display = "table";
    noClaimsMsg.style.display = "none";

    for (let c of myClaims) {
        let tr = document.createElement("tr");

        let cells = [
            c.claimId,
            c.itemId,
            c.itemName,
            c.submittedDate
        ];

        for (let val of cells) {
            let td = document.createElement("td");
            td.innerText = val;
            tr.appendChild(td);
        }

        let tdAction = document.createElement("td");

        if (c.status === "Pending Verification") {
            let cancelBtn = document.createElement("button");

            cancelBtn.type = "button";
            cancelBtn.className = "btn_action btn_delete";
            cancelBtn.innerText = "Withdraw Claim";

            cancelBtn.onclick = function () {
                withdrawClaim(c.claimId);
            };

            tdAction.appendChild(cancelBtn);

        } else {
            tdAction.innerText = "Ready at Building D Desk";
        }

        tr.appendChild(tdAction);
        tableBody.appendChild(tr);
    }
}


function withdrawClaim(claimId) {
    let confirmWithdraw = confirm("Withdraw ownership claim " + claimId + "?");

    if (!confirmWithdraw) return;

    myClaims = myClaims.filter(function (c) {
        return c.claimId !== claimId;
    });

    updateTabButtons();
    renderActiveTab();

    let msg = document.getElementById("action_msg");

    msg.style.color = "#d93025";
    msg.innerText = "Claim " + claimId + " has been withdrawn.";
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
