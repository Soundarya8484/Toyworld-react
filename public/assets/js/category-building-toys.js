// ========================================
// ToyWorld - Building Toys Category
// Add to Cart Functionality
// ========================================

// Get cart from localStorage
function getBuildingToysCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("toyworldCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

// Save cart to localStorage
function saveBuildingToysCart(cart) {
    localStorage.setItem("toyworldCart", JSON.stringify(cart));
}

// Update cart count
function updateBuildingToysCartCount() {

    const cart = getBuildingToysCart();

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
// Initialize Building Toys
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Display existing cart count
    updateBuildingToysCartCount();

    // Select all product cards
    const productCards = document.querySelectorAll(
        "main > section[aria-labelledby='category-heading'] article"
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

        // Add click event
        button.addEventListener("click", function () {

            const name = productName.textContent.trim();

            const price = Number(
                paragraphs[1].textContent.replace(/[^\d]/g, "")
            );

            const imagePath = productImage.getAttribute("src");

            const imageFile = imagePath.split("/").pop();

            // Generate unique product ID
            const productId = imageFile.replace(/\.[^.]+$/, "");

            if (!name || !price || !imageFile) {
                alert("Unable to add this product. Please try again.");
                return;
            }

            const cart = getBuildingToysCart();

            // Check whether product already exists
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

            // Save updated cart
            saveBuildingToysCart(cart);

            // Update header count
            updateBuildingToysCartCount();

            // Button feedback
            const originalText = button.textContent;

            button.textContent = "Added to cart ✓";

            setTimeout(() => {
                button.textContent = originalText;
            }, 1500);

        });

    });

});