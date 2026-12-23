document.addEventListener("DOMContentLoaded", function () {

    const categoryPages = {
        "Building toys": "category-building-toys.html",
        "Plush friends": "category-plush-friends.html",
        "Arts & crafts": "category-arts-crafts.html",
        "Games & puzzles": "category-games-puzzles.html",
        "Outdoor play": "category-outdoor-play.html"
    };

    document.querySelectorAll(".category-card").forEach(card => {

        const categoryName = card.querySelector("h2, h3, p");

        if (!categoryName) return;

        const page = categoryPages[categoryName.textContent.trim()];

        if (page) {
            card.style.cursor = "pointer";

            card.addEventListener("click", function () {
                window.location.href = page;
            });
        }

    });

});