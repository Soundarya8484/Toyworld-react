
// ========================================
// ToyWorld - Dynamic Product Page
// Product Links + Product Details
// All Five Categories + Homepage Bestsellers
// ========================================

const categories = [
    {
        file: "category-building-toys.html",
        name: "Building Toys"
    },
    {
        file: "category-plush-friends.html",
        name: "Plush Friends"
    },
    {
        file: "category-arts-crafts.html",
        name: "Arts & Crafts"
    },
    {
        file: "category-games-puzzles.html",
        name: "Games & Puzzles"
    },
    {
        file: "category-outdoor-play.html",
        name: "Outdoor Play"
    }
];


// ========================================
// GET PRODUCT ID FROM IMAGE
// ========================================

function getProductId(imagePath) {

    const imageFile = imagePath.split("/").pop();

    return imageFile
        .replace(/^product-/, "")
        .replace(/\.[^.]+$/, "");
}


// ========================================
// UPDATE PRODUCT LINKS ON CATEGORY PAGES
// ========================================

function updateProductLinks() {

    const productCards = document.querySelectorAll(
        "main section article"
    );

    productCards.forEach(card => {

        const image = card.querySelector("img");

        if (!image) return;

        const imagePath = image.getAttribute("src");

        if (!imagePath) return;

        const productId = getProductId(imagePath);

        const productLink = "product.html?id=" + productId;

        const links = card.querySelectorAll("a");

        links.forEach(link => {
            link.href = productLink;
        });

    });
}


// ========================================
// GET CART
// ========================================

function getCart() {

    try {

        const cart = JSON.parse(
            localStorage.getItem("toyworldCart")
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        return [];

    }
}


// ========================================
// SAVE CART
// ========================================

function saveCart(cart) {

    localStorage.setItem(
        "toyworldCart",
        JSON.stringify(cart)
    );

}


// ========================================
// UPDATE CART COUNT
// ========================================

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

    }

}


// ========================================
// LOAD ALL PRODUCTS FROM CATEGORY PAGES
// ========================================

async function loadAllProducts() {

    const allProducts = [];

    // Load products from all five categories

    for (const category of categories) {

        try {

            const response = await fetch("/source-pages/" + category.file);

            if (!response.ok) continue;

            const html = await response.text();

            const parser = new DOMParser();

            const documentPage = parser.parseFromString(
                html,
                "text/html"
            );

            const cards = documentPage.querySelectorAll(
                "main section article"
            );

            cards.forEach(card => {

                const image = card.querySelector("img");
                const heading = card.querySelector("h2");
                const paragraphs = card.querySelectorAll("p");

                if (!image || !heading) return;

                const imagePath = image.getAttribute("src");

                if (!imagePath) return;

                const productId = getProductId(imagePath);

                const age = paragraphs[0]?.textContent.trim() || "All Ages";

                const priceText = paragraphs[1]?.textContent || "0";

                const price = Number(
                    priceText.replace(/[^\d.]/g, "")
                ) || 0;

                allProducts.push({

                    id: productId,

                    name: heading.textContent.trim(),

                    age: age,

                    price: price,

                    image: imagePath,

                    category: category.name,

                    categoryFile: category.file,

                    description:
                        `${heading.textContent.trim()} is a fun toy designed to encourage creativity, imagination and enjoyable play.`

                });

            });

        } catch (error) {

            console.error(
                "Error loading category:",
                category.file,
                error
            );

        }

    }


    // ========================================
    // HOMEPAGE BESTSELLERS
    // ========================================

    const bestsellers = [

        {
            id: "rainbow-stackers",
            name: "Rainbow Stackers",
            age: "Ages 2+",
            price: 349,
            image: "assets/homepage/images/product-rainbow-stackers.jpg"
        },

        {
            id: "maple-the-bear",
            name: "Maple the Bear",
            age: "Ages 1+",
            price: 649,
            image: "assets/homepage/images/product-maple-the-bear.jpg"
        },

        {
            id: "blast-off-rocket",
            name: "Blast-Off Rocket",
            age: "Ages 3+",
            price: 599,
            image: "assets/homepage/images/product-blast-off-rocket.jpg"
        },

        {
            id: "dino-pals-puzzle",
            name: "Dino Pals Puzzle",
            age: "Ages 4+",
            price: 319,
            image: "assets/homepage/images/product-dino-pals-puzzle.jpg"
        }

    ];

    bestsellers.forEach(product => {

        allProducts.push({

            ...product,

            category: "Bestsellers",

            categoryFile: "bestsellers.html",

            description:
                `${product.name} is a fun toy designed to encourage creativity, imagination and enjoyable play.`

        });

    });

    return allProducts;

}


// ========================================
// DISPLAY PRODUCT DETAILS
// ========================================

function displayProduct(product) {

    document.title = product.name + " | ToyWorld";

    const setText = (id, value) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    };

    setText("product-name", product.name);

    setText("breadcrumb-name", product.name);

    setText("product-age", product.age);

    setText("product-price", "₹" + product.price);

    setText("product-description", product.description);

    setText("detail-age", product.age);


    // Product image

    const productImage = document.getElementById("product-image");

    if (productImage) {

        productImage.src = product.image;

        productImage.alt = product.name;

    }


    // Category breadcrumb

    const categoryLink = document.getElementById("category-link");

    if (categoryLink) {

        categoryLink.href = product.categoryFile;

        categoryLink.textContent = product.category;

    }


    // Back button

    const backLink = document.getElementById("back-category-link");

    if (backLink) {

        backLink.href = product.categoryFile;

        backLink.textContent = "← Back to " + product.category;

    }


    // Add to Cart button

    const addButton = document.getElementById("add-to-cart");

    const buyButton = document.getElementById("buy-now");

    if (addButton) {

        addButton.onclick = function () {

            addProductToCart(product, false);

        };

    }

    if (buyButton) {

        buyButton.onclick = function () {

            addProductToCart(product, true);

        };

    }

}


// ========================================
// ADD PRODUCT TO CART
// ========================================

function addProductToCart(product, buyNow) {

    const quantityInput = document.getElementById("quantity");

    const quantity = Number(quantityInput?.value || 1);

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
    ) {

        alert("Please select a quantity between 1 and 10.");

        return;

    }

    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        if (existingProduct.quantity + quantity > 10) {

            alert("Maximum quantity allowed is 10.");

            return;

        }

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            image: product.image,

            quantity: quantity

        });

    }

    saveCart(cart);

    updateCartCount();

    const message = document.getElementById("cart-message");

    if (message) {

        message.textContent = product.name + " added to cart!";

    }

    if (buyNow) {

        window.location.href = "cart.html";

    }

}


// ========================================
// LOAD SELECTED PRODUCT
// ========================================

async function loadProduct() {

    const params = new URLSearchParams(
        window.location.search
    );

    const productId = params.get("id");

    if (!productId) return;

    const products = await loadAllProducts();

    const product = products.find(
        item => item.id === productId
    );

    if (product) {

        displayProduct(product);

    } else {

        const productName = document.getElementById("product-name");

        if (productName) {

            productName.textContent = "Product not found";

        }

    }

}


// ========================================
// INITIALIZE
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    updateProductLinks();

    updateCartCount();

    loadProduct();

});
