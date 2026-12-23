// ========================================
// ToyWorld - Arts and Crafts Category
// Add to Cart Functionality
// ========================================

// Get cart from localStorage
function getArtsCraftsCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("toyworldCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

// Save cart
function saveArtsCraftsCart(cart) {
    localStorage.setItem("toyworldCart", JSON.stringify(cart));
}

// Update cart count
function updateArtsCraftsCartCount() {

    const cart = getArtsCraftsCart();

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
// Initialize Arts and Crafts
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    updateArtsCraftsCartCount();

    const productCards = document.querySelectorAll(
        "main > section[aria-labelledby='arts-heading'] article"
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

            const cart = getArtsCraftsCart();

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

            saveArtsCraftsCart(cart);

            updateArtsCraftsCartCount();

            const originalText = button.textContent;

            button.textContent = "Added to cart ✓";

            setTimeout(() => {
                button.textContent = originalText;
            }, 1500);

        });

    });

});