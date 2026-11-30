
//  SELECT HTML ELEMENTS


const reportForm = document.getElementById("report-form");
const problemTitle = document.getElementById("problem-title");
const category = document.getElementById("category");
const locationInput = document.getElementById("location");
const description = document.getElementById("description");
const imageInput = document.getElementById("problem-image");

const reportsContainer = document.querySelector(".reports-container");
const searchInput = document.getElementById("search-reports");
const categoryFilter = document.getElementById("category-filter");



// FORM VALIDATION & SUBMIT


reportForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values
    const title = problemTitle.value.trim();
    const selectedCategory = category.value;
    const location = locationInput.value.trim();
    const details = description.value.trim();

    // Check empty fields
    if (
        title === "" ||
        selectedCategory === "" ||
        location === "" ||
        details === ""
    ) {
        alert("Fadlan buuxi dhammaan meelaha muhiimka ah.");
        return;
    }

    // Check image
    const imageFile = imageInput.files[0];

    if (imageFile && !imageFile.type.startsWith("image/")) {
        alert("Fadlan dooro sawir sax ah.");
        return;
    }

    // Create new report
    if (imageFile) {

        const reader = new FileReader();

        reader.onload = function () {
            createReport(title, selectedCategory, location, details, reader.result);
            reportForm.reset();
        };

        reader.readAsDataURL(imageFile);

    } else {

        createReport(title, selectedCategory, location, details, "");

        reportForm.reset();
    }

    alert("Warbixintaada si guul leh ayaa loo gudbiyey!");

});


// CREATE NEW REPORT


function createReport(title, selectedCategory, location, details, image) {

    // Create article
    const reportCard = document.createElement("article");

    reportCard.classList.add("report-card", "user-report");

    // Add category for filtering
    reportCard.dataset.category = selectedCategory;

    // Create image
    const reportImage = document.createElement("img");

    reportImage.src = image || "IMG/somali.jpg";
    reportImage.alt = title;

    // Create title
    const reportHeading = document.createElement("h3");

    reportHeading.textContent = title;

    // Create category
    const categoryText = document.createElement("p");

    categoryText.textContent = "Qeybta: " + selectedCategory;

    // Create location
    const locationText = document.createElement("p");

    locationText.textContent = "Goobta: " + location;

    // Create description
    const descriptionText = document.createElement("p");

    descriptionText.textContent = details;

    // Create status
    const statusText = document.createElement("p");

    statusText.textContent = "Xaaladda: Wali wax lagama qabanin";

    // Add elements to article
    reportCard.append(
        reportImage,
        reportHeading,
        categoryText,
        locationText,
        descriptionText,
        statusText
    );

    // Add report to website
    reportsContainer.prepend(reportCard);

    // Update search and filter
    filterReports();
}


// SEARCH REPORTS


searchInput.addEventListener("input", filterReports);



// CATEGORY FILTER


categoryFilter.addEventListener("change", filterReports);


// FILTER FUNCTION

function filterReports() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const allReports = document.querySelectorAll(".report-card");

    allReports.forEach(function (report) {

        const reportText = report.textContent.toLowerCase();

        const reportCategory = report.dataset.category ||
            getCategory(report);

        const matchesSearch = reportText.includes(searchValue);

        const matchesCategory =
            selectedCategory === "" ||
            reportCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            report.style.display = "block";

        } else {

            report.style.display = "none";

        }

    });

}



// GET CATEGORY FROM OLD REPORTS


function getCategory(report) {

    const categoryParagraph = Array.from(report.querySelectorAll("p"))
        .find(function (paragraph) {
            return paragraph.textContent.startsWith("Qeybta:");
        });

    if (!categoryParagraph) return "";

    const categoryText = categoryParagraph.textContent
        .replace("Qeybta:", "")
        .trim()
        .toLowerCase();

    const categories = {
        "waddo": "roads",
        "biyaha": "water",
        "qashin": "waste",
        "koronto": "electricity",
        "amni daro": "safety",
        "wax kale": "other"
    };

    return categories[categoryText] || "";

}
