// ========================================
// ToyWorld - Dynamic Shopping Cart
// ========================================

// Get cart from localStorage
function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("toyworldCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        console.error("Error reading cart:", error);
        return [];
    }
}

// Save cart
function saveCart(cart) {
    localStorage.setItem("toyworldCart", JSON.stringify(cart));
}

// Update header cart count
function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const cartLink = document.querySelector(
        ".header-actions a[href='cart.html']"
    );

    if (cartLink) {
        cartLink.textContent = `Cart (${count})`;
        cartLink.setAttribute("aria-label", `Cart, ${count} items`);
    }
}

// Display cart products
function displayCart() {

    const cart = getCart();

    const cartItems = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("cart-subtotal");
    const totalElement = document.getElementById("cart-total");

    if (!cartItems) {
        console.error("Cart items element not found.");
        return;
    }

    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li>
                <p>Your cart is empty.</p>
                <a href="shop.html">Continue shopping</a>
            </li>
        `;

    } else {

        cart.forEach((item, index) => {

            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;

            subtotal += price * quantity;

            // Get product image path safely
            const image = String(item.image || "");

            const imagePath = image.includes("/")
                ? image
                : `assets/homepage/images/${image}`;

            const li = document.createElement("li");

            li.innerHTML = `
                <article>

                    <img
                        src="${imagePath}"
                        alt="${item.name || "Toy product"}"
                        width="120"
                        height="120"
                    >

                    <h2>${item.name || "Toy Product"}</h2>

                    <p>₹${price}</p>

                    <label>
                        Quantity

                        <input
                            type="number"
                            class="cart-quantity"
                            data-index="${index}"
                            value="${quantity}"
                            min="1"
                            max="10"
                        >
                    </label>

                    <button
                        type="button"
                        class="remove-cart-item"
                        data-index="${index}"
                    >
                        Remove
                    </button>

                </article>
            `;

            cartItems.appendChild(li);

        });

    }

    // Update subtotal and total
    if (subtotalElement) {
        subtotalElement.textContent = subtotal;
    }

    if (totalElement) {
        totalElement.textContent = subtotal;
    }

    updateCartCount();
}

// Change product quantity
document.addEventListener("change", function(event) {

    if (event.target.classList.contains("cart-quantity")) {

        const index = Number(event.target.dataset.index);
        const quantity = Number(event.target.value);

        const cart = getCart();

        if (
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 10 ||
            !cart[index]
        ) {
            alert("Please enter a quantity between 1 and 10.");
            displayCart();
            return;
        }

        cart[index].quantity = quantity;

        saveCart(cart);

        displayCart();
    }

});

// Remove product
document.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-cart-item")) {

        const index = Number(event.target.dataset.index);

        const cart = getCart();

        if (!cart[index]) return;

        cart.splice(index, 1);

        saveCart(cart);

        displayCart();
    }

});

// Initialize cart
document.addEventListener("DOMContentLoaded", function() {

    displayCart();

});