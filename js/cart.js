let cart = JSON.parse(localStorage.getItem("shopeaseCart")) || [];

const cartItems = document.getElementById("cartItems");

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty!</h2>
                <p>Discover something you love.</p>
                <br>
                <a href="index.html#shop" class="primary-btn">
                    Start Shopping
                </a>
            </div>
        `;

        document.getElementById("cartSummary").style.display = "none";

        return;
    }

    document.getElementById("cartSummary").style.display = "block";

    cart.forEach(item => {

        cartItems.innerHTML += `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-details">

                    <h3>${item.name}</h3>

                    <p>$${Number(item.price).toFixed(2)}</p>

                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">

                    Remove

                </button>

            </div>

        `;

    });

    calculateTotal();

}


function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();

}


function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

}


function calculateTotal() {

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    document.getElementById("cartTotal").textContent =
        total.toFixed(2);

}


function saveCart() {

    localStorage.setItem("shopeaseCart", JSON.stringify(cart));

    displayCart();

}


displayCart();