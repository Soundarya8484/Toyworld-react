// ========================================
// ToyWorld - Outdoor Play Category
// Add to Cart Functionality
// ========================================

// Get cart from localStorage
function getOutdoorPlayCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("toyworldCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

// Save cart
function saveOutdoorPlayCart(cart) {
    localStorage.setItem("toyworldCart", JSON.stringify(cart));
}

// Update cart count
function updateOutdoorPlayCartCount() {

    const cart = getOutdoorPlayCart();

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const cartCount = document.querySelector(
        ".header-actions a[href='cart.html'] span"
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// ========================================
// Initialize Outdoor Play
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    updateOutdoorPlayCartCount();

    const productCards = document.querySelectorAll(
        "main > section[aria-labelledby='outdoor-heading'] article"
    );

    productCards.forEach(card => {

        const button = card.querySelector("button");
        const productName = card.querySelector("h2");
        const productImage = card.querySelector("img");

        const paragraphs = card.querySelectorAll(":scope > p");

        if (
            !button ||
            !productName ||
            !productImage ||
            paragraphs.length < 2
        ) {
            return;
        }

        button.addEventListener("click", function () {

            const name = productName.textContent.trim();

            const price = Number(
                paragraphs[1].textContent.replace(/[^\d]/g, "")
            );

            const imagePath = productImage.getAttribute("src");
            const imageFile = imagePath.split("/").pop();

            const productId = imageFile.replace(/\.[^.]+$/, "");

            if (!name || !price || !imageFile) {
                alert("Unable to add this product. Please try again.");
                return;
            }

            const cart = getOutdoorPlayCart();

            const existingProduct = cart.find(
                item => item.id === productId
            );

            if (existingProduct) {

                if (Number(existingProduct.quantity) >= 10) {
                    alert("Maximum quantity allowed is 10.");
                    return;
                }

                existingProduct.quantity =
                    Number(existingProduct.quantity) + 1;

            } else {

                cart.push({
                    id: productId,
                    name: name,
                    price: price,
                    image: imageFile,
                    quantity: 1
                });

            }

            saveOutdoorPlayCart(cart);

            updateOutdoorPlayCartCount();

            const originalText = button.textContent;

            button.textContent = "Added to cart ✓";

            setTimeout(() => {
                button.textContent = originalText;
            }, 1500);

        });

    });

});