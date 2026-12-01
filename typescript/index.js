// ================= PRODUCT DATA =================

var products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 120,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 180,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Casual T-Shirt",
        category: "Clothing",
        price: 25,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "Shoes",
        price: 90,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Leather Bag",
        category: "Accessories",
        price: 75,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 65,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Denim Jacket",
        category: "Clothing",
        price: 85,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Sports Shoes",
        category: "Shoes",
        price: 110,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Sunglasses",
        category: "Accessories",
        price: 40,
        rating: 4.0,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Laptop",
        category: "Electronics",
        price: 850,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Cotton Hoodie",
        category: "Clothing",
        price: 55,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Travel Backpack",
        category: "Accessories",
        price: 95,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    }
];


// ================= SELECT ELEMENTS =================

var productList = document.getElementById("product-list");
var searchInput = document.getElementById("search");
var categoryInput = document.getElementById("category");
var priceInput = document.getElementById("price");
var priceValue = document.getElementById("price-value");
var sortInput = document.getElementById("sort");
var resultCount = document.getElementById("result-count");
var resetButton = document.getElementById("reset");
var cartCount = document.getElementById("cart-count");

var cart = 0;


// ================= DISPLAY PRODUCTS =================

function displayProducts(items) {

    resultCount.textContent = `${items.length} products found`;

    if (items.length === 0) {
        productList.innerHTML = `
            <div class="col-12">
                <div class="empty-message">
                    <h4>No Products Found!</h4>
                    <p>Try changing your search or filters.</p>
                </div>
            </div>
        `;
        return;
    }

    productList.innerHTML = items.map(function(product) {

        return `
            <div class="col-12 col-sm-6 col-lg-4 col-xl-3">

                <div class="card product-card shadow-sm">

                    <img
                        src="${product.image}"
                        class="product-img"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <div class="card-body">

                        <div class="mb-3">
                            <span class="category-badge">
                                ${product.category}
                            </span>
                        </div>

                        <h5 class="card-title">
                            ${product.name}
                        </h5>

                        <p class="text-warning mb-2">
                            ★ ${product.rating} / 5
                        </p>

                        <p class="product-price">
                            $${product.price.toFixed(2)}
                        </p>

                        <button
                            class="btn btn-dark w-100 add-to-cart"
                            data-id="${product.id}"
                        >
                            Add to Cart
                        </button>

                    </div>
                </div>
            </div>
        `;

    }).join("");
}


// ================= FILTER PRODUCTS =================

function filterProducts() {

    var searchText = searchInput.value
        .trim()
        .toLowerCase();

    var selectedCategory = categoryInput.value;

    var maxPrice = Number(priceInput.value);

    var selectedSort = sortInput.value;

    // Advanced filter method
    var filteredProducts = products.filter(function(product) {

        var matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        var matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        var matchesPrice = product.price <= maxPrice;

        return matchesSearch &&
               matchesCategory &&
               matchesPrice;
    });


    // Sort products by price
    if (selectedSort === "low") {

        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });

    } else if (selectedSort === "high") {

        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }


    // Display filtered products
    displayProducts(filteredProducts);
}


// ================= EVENT LISTENERS =================

searchInput.addEventListener("input", filterProducts);

categoryInput.addEventListener("change", filterProducts);

priceInput.addEventListener("input", function() {

    priceValue.textContent = priceInput.value;

    filterProducts();
});

sortInput.addEventListener("change", filterProducts);


// ================= RESET FILTERS =================

resetButton.addEventListener("click", function() {

    searchInput.value = "";
    categoryInput.value = "all";
    priceInput.value = 1000;
    priceValue.textContent = "1000";
    sortInput.value = "default";

    filterProducts();
});


// ================= ADD TO CART =================

productList.addEventListener("click", function(event) {

    var button = event.target.closest(".add-to-cart");

    if (!button) {
        return;
    }

    cart++;

    cartCount.textContent = cart;

    button.textContent = "Added to Cart!";
    button.classList.replace("btn-dark", "btn-success");
});


// ================= INITIAL DISPLAY =================

filterProducts();

var name = "Laptop";
var price = 850;

var product = `
    <h3>${name}</h3>
    <p>$${price}</p>
`;






var result = products.filter(function(product) {
    return product.price <= 100;
});