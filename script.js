// North Star Bakery - Favorites Feature

const bakeryProducts = [
    "Sourdough Bread",
    "French Baguettes",
    "Multigrain Bread",
    "Signature Loaf",
    "Butter Croissants",
    "Chocolate Pastries",
    "Freshly Baked Cookies",
    "Seasonal Fruit Pastries",
    "Classic Celebration Cakes",
    "Custom Birthday Cakes",
    "Seasonal Specialty Cakes"
];

// Load saved favorites from browser storage
let favorites = JSON.parse(
    localStorage.getItem("bakeryFavorites") || "[]"
);

// Save favorites to browser storage
function saveFavorites() {
    localStorage.setItem(
        "bakeryFavorites",
        JSON.stringify(favorites)
    );
}

// Add or remove a favorite
function toggleFavorite(product) {
    if (favorites.includes(product)) {
        favorites = favorites.filter(
            item => item !== product
        );
    } else {
        favorites.push(product);
    }

    saveFavorites();
    displayProducts();
    displayFavorites();
}

// Display available bakery products
function displayProducts() {
    const container = document.getElementById(
        "favorite-products"
    );

    if (!container) return;

    container.innerHTML = "";

    bakeryProducts.forEach(product => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "favorite-button";

        button.textContent = favorites.includes(product)
            ? "♥ " + product
            : "♡ " + product;

        button.setAttribute(
            "aria-pressed",
            String(favorites.includes(product))
        );

        button.addEventListener("click", () => {
            toggleFavorite(product);
        });

        container.appendChild(button);
    });
}

// Display saved favorites
function displayFavorites() {
    const list = document.getElementById("favorites-list");

    if (!list) return;

    list.innerHTML = "";

    if (favorites.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No favorites saved yet.";
        list.appendChild(item);
        return;
    }

    favorites.forEach(product => {
        const item = document.createElement("li");
        item.textContent = product;
        list.appendChild(item);
    });
}

// Clear all saved favorites
function clearFavorites() {
    favorites = [];
    saveFavorites();
    displayProducts();
    displayFavorites();
}

// Initialize the favorites feature
document.addEventListener("DOMContentLoaded", () => {
    displayProducts();
    displayFavorites();

    const clearButton = document.getElementById(
        "clear-favorites"
    );

    if (clearButton) {
        clearButton.addEventListener(
            "click", clearFavorites
        );
    }
});
// Contact form validation
function setupFormValidation() {
    const form = document.getElementById("preorder-form");

    if (!form) return;

    form.noValidate = true;

    const validationRules = [
        {
            id: "name",
            check: value => value.trim().length >= 2,
            message: "Please enter your full name."
        },
        {
            id: "email",
            check: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: "Please enter a valid email address."
        },
        {
            id: "request-type",
            check: value => value !== "",
            message: "Please select a request type."
        },
        {
    id: "pickup-date",
    check: value => {
        if (value === "") return true;

        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return value >= `${year}-${month}-${day}`;
    },
    message: "Please select today or a future pickup date."
},
        {
            id: "item-details",
            check: value => value.trim().length >= 10,
            message: "Please enter at least 10 characters describing your request."
        }
    ];

    function clearErrors() {
        form.querySelectorAll(".error-message").forEach(
            error => error.remove()
        );

        form.querySelectorAll("[aria-invalid]").forEach(
            field => field.removeAttribute("aria-invalid")
        );
    }

    function showError(field, message) {
        const error = document.createElement("p");
        error.className = "error-message";
        error.textContent = message;
        error.setAttribute("role", "alert");

        field.setAttribute("aria-invalid", "true");
        field.insertAdjacentElement("afterend", error);
    }

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        clearErrors();

        let firstInvalid = null;

        validationRules.forEach(function(rule) {
            const field = document.getElementById(rule.id);

            if (!rule.check(field.value)) {
                showError(field, rule.message);

                if (!firstInvalid) firstInvalid = field;
            }
        });

        if (firstInvalid) {
            firstInvalid.focus();
        } else {
            alert("Your request is valid! This is a demonstration form. No request was sent.");
        }
    });

    form.addEventListener("reset", clearErrors);
}

document.addEventListener(
    "DOMContentLoaded", setupFormValidation
);
// Remember the customer's request type
document.addEventListener("DOMContentLoaded", function () {
    const requestType = document.getElementById("request-type");

    if (!requestType) return;

    // Restore the saved selection
    const savedType = localStorage.getItem("bakeryRequestType");

    if (savedType) {
        requestType.value = savedType;
    }

    // Save the selection when it changes
    requestType.addEventListener("change", function () {
        localStorage.setItem("bakeryRequestType", requestType.value);
    });

    // Remove the saved selection when the form is cleared
    requestType.form.addEventListener("reset", function () {
        localStorage.removeItem("bakeryRequestType");
    });
});
// Prevent past pickup dates
document.addEventListener("DOMContentLoaded", function () {
    const pickupDate = document.getElementById("pickup-date");

    if (!pickupDate) return;

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    pickupDate.min = `${year}-${month}-${day}`;
});
// Display saved favorites on the preorder page
function displayPreorderFavorites() {
    const list = document.getElementById(
        "preorder-favorites-list"
    );

    if (!list) return;

    const savedFavorites = JSON.parse(
        localStorage.getItem("bakeryFavorites") || "[]"
    );

    list.innerHTML = "";

    if (savedFavorites.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No favorites saved yet.";
        list.appendChild(item);
        return;
    }

    savedFavorites.forEach(product => {
        const item = document.createElement("li");
        item.textContent = product;
        list.appendChild(item);
    });
}

document.addEventListener(
    "DOMContentLoaded", displayPreorderFavorites
    );