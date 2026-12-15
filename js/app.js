"use strict";

// Get HTML elements
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");
const resultCount = document.getElementById("result-count");
const statusMessage = document.getElementById("status");

// Product categories
const categories = ["All", "Millets", "Oils", "Spices", "Snacks"];

let products = [];
let activeCategory = "All";

// Format product price
function formatPrice(price) {
    return Number(price).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Create category filter buttons
function createFilterButtons() {
    filterButtons.replaceChildren();

    categories.forEach(category => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "filter-button";
        button.textContent = category;

        button.setAttribute(
            "aria-pressed",
            String(category === activeCategory)
        );

        button.addEventListener("click", () => {
            activeCategory = category;
            updateFilterButtonStates();
            displayProducts();
        });

        filterButtons.appendChild(button);
    });
}

// Update filter button states
function updateFilterButtonStates() {
    filterButtons.querySelectorAll("button").forEach(button => {
        button.setAttribute(
            "aria-pressed",
            String(button.textContent === activeCategory)
        );
    });
}

// Create product card
function createProductCard(product) {
    const article = document.createElement("article");
    article.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";

    // Product images
    image.src = product.id === "P01"
        ? "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9W97AMZ1NYQFHD0YFV2H02Y/assets/29671607-cd83-4849-a8bf-085925480860.jpg"
        : product.id === "P02"
            ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSigYxwk-3xaUVz3ITimF29u4Eb54GN1_eUVtl90LMHDg&s=10"
            : product.id === "P03"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIrULo_yldXpDAetunoy4HKlOru1HYRBph75zOGc1bCS2QroM7rafO3nQY&s=10"
                : product.id === "P04"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtUfRbwIwi7mc6B2kylLeDhWCVSqRzl6Xo2uAPzw5FIyavEhPwKhk9UYg&s=10"
                : product.id === "P05"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_Sxw3K_pWoFPu3M-cd09IFnAt7xzkXiiLnEVoKsQ-nw&s=10"
                : product.id === "P06"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCS_axbXAoLL2GO5ZwK7MEX2iKqKoGATWmG1QNijVcCQ&s=10"
                : product.id === "P07"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc2aO4R1orZGPisBsLbVJsiluNNOeCfUnFCwhOJFZubQ&s=10"
                : product.id === "P08"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdTbLB85A8s6vfmyVDtyvHQSnaYwv2ECiv3Lm5TFFdWA&s=10"
                : product.id === "P09"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQhuB5iTJEb3FBu0TKEzusdls8vQO1e3WxkF__Ohf3dQ&s=10"
                : product.id === "P10"
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgclMQSqocJwhpxa6FuDXNqTuWNO7L_694JwzOGUvoyA&s=10"

                : `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;

        
    
    image.alt = product.name;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-button";

    addButton.textContent = product.inStock
        ? "Add to cart"
        : "Out of stock";

    addButton.disabled = !product.inStock;

    addButton.addEventListener("click", () => {
        window.addToCart(product);
    });

    bottom.append(price, addButton);

    info.append(category, name, bottom);

    if (!product.inStock) {
        const stock = document.createElement("p");
        stock.className = "stock-label";
        stock.textContent = "Out of stock";

        info.appendChild(stock);
    }

    article.append(image, info);

    return article;
}

// Display products
function displayProducts() {
    const term = searchInput.value.trim().toLowerCase();

    const visible = products.filter(product =>
        (activeCategory === "All" ||
        product.category === activeCategory) &&
        product.name.toLowerCase().includes(term)
    );

    productGrid.replaceChildren();

    resultCount.textContent =
        `Showing ${visible.length} of ${products.length} products`;

    if (visible.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No products match your search.";

        productGrid.appendChild(message);
        return;
    }

    visible.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });
}

// Load products from JSON
async function loadProducts() {
    statusMessage.textContent = "Loading products…";

    try {
        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Product data must be an array");
        }

        products = data;

        createFilterButtons();
        displayProducts();

        statusMessage.textContent = "";

    } catch (error) {
        console.error(error);

        statusMessage.textContent =
            "Sorry, products could not be loaded. Please refresh.";

        resultCount.textContent = "Products are unavailable.";
    }
}

// Search products
searchInput.addEventListener("input", displayProducts);

// Start loading products
loadProducts();
