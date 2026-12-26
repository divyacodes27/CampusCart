
// CAMPUSCART JAVASCRIPT

// Search button functionality
const searchButton = document.querySelector(".search-box button");

searchButton.addEventListener("click", function() {

    const searchInput = document.querySelector(".search-box input");

    const searchValue = searchInput.value.toLowerCase().trim();

    const products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        const productName = product.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});

// Sell button functionality
const sellButton = document.querySelector(".sell-btn");

sellButton.addEventListener("click", function() {

    alert("Welcome to CampusCart! Selling feature coming soon!");

});

// View Product buttons
const viewButtons = document.querySelectorAll(".product-card button");

viewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName = button.parentElement.querySelector("h3").textContent;

        alert("You selected: " + productName);

    });

});
