// Checkbox for recurring donation
document.getElementById("recurring").addEventListener("change", function () {
    var section = document.getElementById("creditSection");
    if (this.checked) {
        section.classList.remove("hidden");
    } else {
        section.classList.add("hidden");
    }
});

// Form submission
document.getElementById("donationForm").addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you! Your donation information has been submitted.");
});

