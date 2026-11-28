// Get monthly and yearly buttons
var monthlyBtn = document.getElementById("monthly");
var yearlyBtn = document.getElementById("yearly");

// Get all price and unit elements
var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    prices.forEach(function(price) {

        price.textContent = price.dataset[period];

    });

    units.forEach(function(unit) {

        if (period === "monthly") {
            unit.textContent = "per month";
        } else {
            unit.textContent = "per year";
        }

    });

    // Update button styles
    monthlyBtn.classList.toggle("active", period === "monthly");
    yearlyBtn.classList.toggle("active", period === "yearly");

    // Update accessibility status
    monthlyBtn.setAttribute(
        "aria-pressed",
        period === "monthly"
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        period === "yearly"
    );
}

// Monthly button click
monthlyBtn.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyBtn.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");