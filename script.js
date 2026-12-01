
const tabs = document.querySelectorAll(".tab");
const properties = document.querySelectorAll(".property-card");

let selectedPurpose = "Buy";

// Buy and Rent buttons
tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {

        tabs.forEach(function(item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        selectedPurpose = tab.dataset.purpose;

        filterProperties();
    });
});

// Search button
document.getElementById("searchButton").addEventListener("click", function() {
    filterProperties();
});

// Filter properties
function filterProperties() {

    const location = document.getElementById("location").value;
    const type = document.getElementById("type").value;
    const budget = document.getElementById("budget").value;

    let visibleCount = 0;

    properties.forEach(function(property) {

        const purposeMatch =
            property.dataset.purpose === selectedPurpose;

        const locationMatch =
            location === "" || property.dataset.location === location;

        const typeMatch =
            type === "" || property.dataset.type === type;

        const price = Number(property.dataset.price);

        const budgetMatch =
            budget === "" || price === 0 || price <= Number(budget);

        if (purposeMatch && locationMatch && typeMatch && budgetMatch) {

            property.style.display = "block";
            visibleCount++;

        } else {

            property.style.display = "none";

        }

    });

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}

// Contact form
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your enquiry has been recorded in this demo.";

    this.reset();

});
