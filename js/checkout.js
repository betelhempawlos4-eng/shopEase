let cart = JSON.parse(localStorage.getItem("shopeaseCart")) || [];

const orderItems = document.getElementById("orderItems");

function displayOrder() {

    orderItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const subtotal = Number(item.price) * item.quantity;

        total += subtotal;

        orderItems.innerHTML += `

            <p>
                ${item.name} × ${item.quantity}
                <strong>$${subtotal.toFixed(2)}</strong>
            </p>

        `;

    });

    document.getElementById("orderTotal").textContent =
        total.toFixed(2);

}

document.getElementById("checkoutForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your shopping cart is empty.");
            return;
        }

        const order = {

            id: Date.now(),

            customer: {
                name: document.getElementById("fullName").value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                address: document.getElementById("address").value,
                city: document.getElementById("city").value
            },

            payment: document.getElementById("payment").value,

            items: cart,

            total: cart.reduce(
                (sum, item) => sum + Number(item.price) * item.quantity,
                0
            ),

            date: new Date().toISOString()

        };

        let orders = JSON.parse(
            localStorage.getItem("shopeaseOrders")
        ) || [];

        orders.push(order);

        localStorage.setItem(
            "shopeaseOrders",
            JSON.stringify(orders)
        );

        localStorage.removeItem("shopeaseCart");

        alert("Your demo order has been placed successfully!");

        window.location.href = "index.html";

    }
);

displayOrder();