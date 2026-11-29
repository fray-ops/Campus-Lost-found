
function matchesCategory(selectedCat, cardCatText) {
    if (selectedCat === "") return true;

    let c = cardCatText.toLowerCase();

    if (selectedCat === "electronics" && c.includes("electronics")) return true;
   if (selectedCat === "accessories" && (c.includes("bags") || c.includes("wallets"))) return true;
    if (selectedCat === "documents" && (c.includes("documents") || c.includes("ids"))) return true;
    if (selectedCat === "stationery" && (c.includes("books") || c.includes("stationery"))) return true;
    if (selectedCat === "keys" && c.includes("keys")) return true;

    return false;
}

function matchesLocation(selectedLoc, cardLocText) {
    if (selectedLoc === "") return true;

    let l = cardLocText.toLowerCase();

if (selectedLoc === "building-d" && l.includes("building d")) return true;
if (selectedLoc === "central-library" && l.includes("library")) return true;
if (selectedLoc === "cafeteria" && l.includes("cafeteria")) return true;
if (selectedLoc === "annex" && l.includes("annex")) return true;
if (selectedLoc === "basement" && l.includes("basement")) return true;
    return false;
}

function filterListings(event) {
        event.preventDefault();
    
    let searchQuery = document.getElementById("search").value.trim().toLowerCase();
    let categoryVal = document.getElementById("filter_category").value;
    let locationVal = document.getElementById("filter_location").value;

    let cards = document.querySelectorAll(".item-card");
    let visibleCount = 0;

    for (let card of cards) {
        let title = card.querySelector(".item-title").innerText.toLowerCase();
        let desc = card.querySelector(".item-description").innerText.toLowerCase();
        let metaSpans = card.querySelectorAll(".item-meta span");
        let cardCategory = metaSpans[0] ? metaSpans[0].innerText : "";
        let cardLocation = metaSpans[1] ? metaSpans[1].innerText : "";

        let matchKeyword = searchQuery === "" || title.includes(searchQuery) || desc.includes(searchQuery) || cardLocation.toLowerCase().includes(searchQuery);
        let matchCat = matchesCategory(categoryVal, cardCategory);
        let matchLoc = matchesLocation(locationVal, cardLocation);

        if (matchKeyword && matchCat && matchLoc) {
            card.style.display = "flex";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    }

    let statsCount = document.querySelector(".catalog-stats strong");
    if (statsCount) {
        statsCount.innerText = visibleCount;
    }

let gridContainer = document.getElementById("itemGrid");
let emptyMsg = document.getElementById("no_results_msg");

if (visibleCount === 0) {

    if (emptyMsg === null) {
        let message = document.createElement("p");

        message.id = "no_results_msg";
        message.innerText = "No matching items found. Try adjusting your search.";

        gridContainer.appendChild(message);
    }

} else {

    if (emptyMsg !== null) {
        emptyMsg.remove();
    }
}

    return false;
}

function resetFilters(event) {
        event.preventDefault();

    document.getElementById("search").value = "";
    document.getElementById("filter_category").value = "";
    document.getElementById("filter_location").value = "";

    filterListings();

    return false;
}

function withdrawListing(button) {
    if (confirm("Are you sure you want to withdraw this report?")) {
        let card = button.closest(".item-card");
        card.remove();
        filterListings();
    }
}

window.onload = function () {
    let searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            filterListings();
        });
    }

    let params = new URLSearchParams(window.location.search);
    let qParam = params.get("q");

    if (qParam && searchInput) {
        searchInput.value = qParam;
        filterListings();
    }
};
