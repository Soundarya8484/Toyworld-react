
// ========================================
// ToyWorld - Dynamic Search
// Searches All Five Categories + Bestsellers
// ========================================

const CATEGORIES = [
    {
        file: "category-building-toys.html",
        name: "Building Toys",
        keyword: "blocks construction stacking wooden"
    },
    {
        file: "category-plush-friends.html",
        name: "Plush Friends",
        keyword: "teddy bear soft stuffed animal"
    },
    {
        file: "category-arts-crafts.html",
        name: "Arts & Crafts",
        keyword: "art drawing painting colouring craft"
    },
    {
        file: "category-games-puzzles.html",
        name: "Games & Puzzles",
        keyword: "board games jigsaw puzzle"
    },
    {
        file: "category-outdoor-play.html",
        name: "Outdoor Play",
        keyword: "outdoor garden sports play"
    }
];


// ========================================
// HOMEPAGE BESTSELLERS
// ========================================

const BESTSELLERS = [
    {
        id: "rainbow-stackers",
        name: "Rainbow Stackers",
        age: "Ages 2+",
        price: 349,
        image: "assets/homepage/images/product-rainbow-stackers.jpg",
        category: "Bestsellers",
        keywords: "rainbow stacker stackers wooden ring colour color"
    },
    {
        id: "maple-the-bear",
        name: "Maple the Bear",
        age: "Ages 1+",
        price: 649,
        image: "assets/homepage/images/product-maple-the-bear.jpg",
        category: "Bestsellers",
        keywords: "maple bear teddy plush soft"
    },
    {
        id: "blast-off-rocket",
        name: "Blast-Off Rocket",
        age: "Ages 3+",
        price: 599,
        image: "assets/homepage/images/product-blast-off-rocket.jpg",
        category: "Bestsellers",
        keywords: "blast off rocket launcher flying foam"
    },
    {
        id: "dino-pals-puzzle",
        name: "Dino Pals Puzzle",
        age: "Ages 4+",
        price: 319,
        image: "assets/homepage/images/product-dino-pals-puzzle.jpg",
        category: "Bestsellers",
        keywords: "dino dinosaur puzzle jigsaw pals"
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
// LOAD PRODUCTS FROM ALL CATEGORIES
// ========================================

async function loadAllSearchProducts() {

    let toys = [...BESTSELLERS];

    for (const category of CATEGORIES) {

        try {

            const response = await fetch("/source-pages/" + category.file);

            if (!response.ok) continue;

            const html = await response.text();

            const parser = new DOMParser();

            const page = parser.parseFromString(
                html,
                "text/html"
            );

            const cards = page.querySelectorAll(
                "main section article"
            );

            cards.forEach(card => {

                const image = card.querySelector("img");

                const heading = card.querySelector("h2, h3");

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

                toys.push({

                    id: productId,

                    name: heading.textContent.trim(),

                    age: age,

                    price: price,

                    image: imagePath,

                    category: category.name,

                    keywords: category.keyword

                });

            });

        } catch (error) {

            console.error(
                "Error loading category:",
                category.name,
                error
            );

        }

    }

    return toys;

}


// ========================================
// DISPLAY SEARCH RESULTS
// ========================================

async function displaySearchResults() {

    const params = new URLSearchParams(
        window.location.search
    );

    const query = (params.get("q") || "").trim();

    const summary = document.getElementById("search-summary");

    const list = document.getElementById("search-results");

    const empty = document.getElementById("search-empty");

    const input = document.getElementById("search-input");

    if (!summary || !list || !empty || !input) {

        console.error("Search page elements not found.");

        return;

    }

    input.value = query;

    list.innerHTML = "";

    empty.hidden = true;


    // Split search into individual words

    const words = query.toLowerCase()
        .split(/\s+/)
        .map(word => word.replace(/[^a-z0-9]/g, ""))
        .filter(word => word.length > 0);


    // Load all products

    const toys = await loadAllSearchProducts();


    // Search product names, categories and keywords

    const matches = toys.filter(toy => {

        if (words.length === 0) return true;

        const searchableText = (

            toy.name + " " +
            toy.category + " " +
            toy.keywords

        ).toLowerCase();

        return words.every(word => {

            return searchableText.indexOf(word) !== -1;

        });

    });


    // Update search summary

    summary.textContent = query

        ? matches.length + ' result(s) for "' + query + '"'

        : "Showing all toys";


    // Show empty message

    if (matches.length === 0) {

        empty.hidden = false;

        empty.textContent =
            "No toys matched your search. Try a different word, such as 'dino', 'bear', or 'rocket'.";

        return;

    }


    // Display matching products

    matches.forEach(toy => {

        const li = document.createElement("li");

        const article = document.createElement("article");

        const link = document.createElement("a");

        link.href = "product.html?id=" + toy.id;


        // Product image

        const img = document.createElement("img");

        img.src = toy.image;

        img.alt = toy.name;


        // Product name

        const title = document.createElement("h2");

        title.textContent = toy.name;


        // Product age and price

        const price = document.createElement("p");

        price.textContent =
            toy.age + " · ₹" + toy.price;


        // Product category

        const category = document.createElement("p");

        category.textContent = toy.category;


        link.appendChild(img);

        link.appendChild(title);

        link.appendChild(price);

        link.appendChild(category);

        article.appendChild(link);

        li.appendChild(article);

        list.appendChild(li);

    });

}


// ========================================
// INITIALIZE SEARCH
// ========================================

window.addEventListener("load", function () {

    displaySearchResults();

});
