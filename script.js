
// Example product information for PickWise

var products = [
    { name: "Samsung Galaxy A55", category: "Phones", price: 280, performance: 8, rating: 4.5 },
    { name: "iPhone 13", category: "Phones", price: 350, performance: 9, rating: 4.7 },
    { name: "Xiaomi Redmi Note 13", category: "Phones", price: 170, performance: 7, rating: 4.3 },
    { name: "Lenovo IdeaPad 3", category: "Laptops", price: 320, performance: 7, rating: 4.2 },
    { name: "ASUS TUF Gaming", category: "Laptops", price: 650, performance: 9, rating: 4.6 },
    { name: "HP Laptop 15", category: "Laptops", price: 250, performance: 6, rating: 4.1 },
    { name: "Sony WH-CH720N", category: "Headphones", price: 85, performance: 8, rating: 4.6 },
    { name: "JBL Tune 510BT", category: "Headphones", price: 35, performance: 6, rating: 4.3 },
    { name: "HyperX Cloud II", category: "Gaming", price: 75, performance: 9, rating: 4.7 },
    { name: "Logitech G305 Mouse", category: "Gaming", price: 40, performance: 8, rating: 4.5 }
];

// Save the selected products in the browser

function getSelected() {
    return JSON.parse(localStorage.getItem("pickedProducts")) || [];
}

function saveSelected(items) {
    localStorage.setItem("pickedProducts", JSON.stringify(items));
}

// Product finder

function findProducts() {
    var category = document.getElementById("category").value;
    var budget = Number(document.getElementById("budget").value);
    var priority = document.getElementById("priority").value;
    var results = document.getElementById("results");

    if (budget <= 0) {
        results.innerHTML = "<p>Please enter a valid budget.</p>";
        return;
    }

    var matches = products.filter(function(product) {
        return product.price <= budget &&
            (category == "All" || product.category == category);
    });

    if (priority == "price") {
        matches.sort(function(a, b) {
            return a.price - b.price;
        });
    } else if (priority == "performance") {
        matches.sort(function(a, b) {
            return b.performance - a.performance;
        });
    } else {
        matches.sort(function(a, b) {
            return b.rating - a.rating;
        });
    }

    if (matches.length == 0) {
        results.innerHTML = "<h3>No products found.</h3><p>Try changing your budget or category.</p>";
        return;
    }

    var output = "<h2>Recommended Products</h2>";

    matches.forEach(function(product) {
        output += `
            <div class="card">
                <h3>${product.name}</h3>
                <p class="price">${product.price} JD</p>
                <p>Category: ${product.category}</p>
                <p>Performance: ${product.performance}/10</p>
                <p>Rating: ${product.rating}/5</p>
                <button onclick="addToCompare('${product.name}')">
                    Add to comparison
                </button>
            </div>
        `;
    });

    results.innerHTML = output;
}

// Add a product to the comparison page

function addToCompare(name) {
    var selected = getSelected();
    var product = products.find(function(item) {
        return item.name == name;
    });

    if (selected.some(function(item) {
        return item.name == name;
    })) {
        alert("This product is already selected.");
        return;
    }

    if (selected.length >= 2) {
        alert("You can only compare two products.");
        return;
    }

    selected.push(product);
    saveSelected(selected);
    alert("Product added! Go to Compare Products.");
}

// Display the comparison

function showComparison() {
    var area = document.getElementById("comparison");
    if (!area) return;

    var selected = getSelected();

    if (selected.length == 0) {
        area.innerHTML = "<p>You haven't selected any products yet.</p>";
        return;
    }

    var output = "";

    selected.forEach(function(product) {
        output += `
            <div class="card">
                <h3>${product.name}</h3>
                <p>Price: ${product.price} JD</p>
                <p>Performance: ${product.performance}/10</p>
                <p>Rating: ${product.rating}/5</p>
            </div>
        `;
    });

    if (selected.length == 2) {
        var first = selected[0];
        var second = selected[1];
        var winner = first.price <= second.price ? first : second;

        output += "<div class='card'><h3>Price comparison</h3>";
        output += "<p>" + winner.name + " is the cheaper option.</p></div>";
    } else {
        output += "<p>Add one more product to complete your comparison.</p>";
    }

    output += "<button onclick='clearComparison()'>Clear comparison</button>";
    area.innerHTML = output;
}

function clearComparison() {
    localStorage.removeItem("pickedProducts");
    showComparison();
}

// Save the user's theme preference

function changeTheme() {
    var dark = document.getElementById("darkMode").checked;
    localStorage.setItem("darkMode", dark);
    applyTheme();
}

function applyTheme() {
    var dark = localStorage.getItem("darkMode") == "true";

    if (dark) {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

    var toggle = document.getElementById("darkMode");
    if (toggle) {
        toggle.checked = dark;
    }
}

// Run the right features when a page opens

document.addEventListener("DOMContentLoaded", function() {
    applyTheme();
    showComparison();
});
