// PRODUCT DATABASE (DEMO DATA)

const products = [

    {
        id: 1,
        name: "Nike Air Sneakers",
        price: 120,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        id: 2,
        name: "Premium Wrist Watch",
        price: 85,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },

    {
        id: 3,
        name: "Modern Headphones",
        price: 65,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    {
        id: 4,
        name: "Stylish Backpack",
        price: 55,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },

    {
        id: 5,
        name: "Classic Sunglasses",
        price: 35,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },

    {
        id: 6,
        name: "Running Shoes",
        price: 95,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
    },

    {
        id: 7,
        name: "Smart Watch",
        price: 110,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },

    {
        id: 8,
        name: "Wireless Earbuds",
        price: 45,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500"
    }

];


// DISPLAY PRODUCTS

function displayProducts(productList) {

    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        container.innerHTML += `

            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>$${product.price.toFixed(2)}</p>

                    <button onclick="addToCart(${product.id})">

                        <i class="fas fa-shopping-cart"></i>

                        Add To Cart

                    </button>

                </div>

            </div>

        `;

    });

}


// SHOPPING CART

let cart = JSON.parse(localStorage.getItem("shopeaseCart")) || [];


// ADD TO CART

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    alert(product.name + " added to your cart!");

}


// SAVE CART

function saveCart() {

    localStorage.setItem("shopeaseCart", JSON.stringify(cart));

    updateCartCount();

}


// UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }

}


// SEARCH PRODUCTS

function searchProducts() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(searchValue)

    );

    displayProducts(filteredProducts);

}


// SEARCH WHILE TYPING

document.getElementById("searchInput").addEventListener("input", searchProducts);


// NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for subscribing to ShopEase!");

    this.reset();

});


// INITIALIZE WEBSITE

displayProducts(products);

updateCartCount();