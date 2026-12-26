document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceSort = document.getElementById("priceSort");

    const productGrid = document.getElementById("productGrid");
    const noResults = document.getElementById("noSearchResults");

    if (!productGrid) return;

    const products = Array.from(
        productGrid.querySelectorAll(".product-card")
    );

    function filterAndSortProducts() {

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value.toLowerCase()
            : "all";

        let visibleProducts = products.filter(product => {

            const productName = product.dataset.name || "";
            const productCategory = product.dataset.category || "";

            const matchesSearch = productName.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        if (priceSort) {

            if (priceSort.value === "low-high") {
                visibleProducts.sort((a, b) =>
                    Number(a.dataset.price) - Number(b.dataset.price)
                );
            }

            else if (priceSort.value === "high-low") {
                visibleProducts.sort((a, b) =>
                    Number(b.dataset.price) - Number(a.dataset.price)
                );
            }
        }

        products.forEach(product => {
            product.style.display = "none";
        });

        visibleProducts.forEach(product => {
            product.style.display = "";
            productGrid.appendChild(product);
        });

        if (noResults) {
            noResults.style.display =
                visibleProducts.length === 0 ? "block" : "none";
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterAndSortProducts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterAndSortProducts);
    }

    if (priceSort) {
        priceSort.addEventListener("change", filterAndSortProducts);
    }

    // ==============================
// SHOPEASE WISHLIST SYSTEM
// ==============================

const wishlistButtons = document.querySelectorAll(".wishlist-button");

let wishlist = JSON.parse(
    localStorage.getItem("shopeaseWishlist")
) || [];

function saveWishlist() {
    localStorage.setItem(
        "shopeaseWishlist",
        JSON.stringify(wishlist)
    );
}

function updateWishlistButtons() {

    wishlistButtons.forEach(button => {

        const productId = button.dataset.productId;
        const icon = button.querySelector("i");

        if (wishlist.includes(productId)) {

            button.classList.add("active");
            icon.classList.remove("far");
            icon.classList.add("fas");

        } else {

            button.classList.remove("active");
            icon.classList.remove("fas");
            icon.classList.add("far");

        }

    });

}

wishlistButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productId = this.dataset.productId;

        if (wishlist.includes(productId)) {

            wishlist = wishlist.filter(id => id !== productId);

        } else {

            wishlist.push(productId);

        }

        saveWishlist();
        updateWishlistButtons();

    });

});

updateWishlistButtons();

});