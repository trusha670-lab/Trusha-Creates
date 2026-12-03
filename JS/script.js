document.addEventListener("DOMContentLoaded", function () {

    // Current year
    document.querySelectorAll(".year").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // Mobile navigation
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", function () {
            nav.classList.toggle("open");
        });
    }

    // Gallery filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const noResults = document.getElementById("noResults");

    function showCategory(category) {

        let visibleCount = 0;

        galleryItems.forEach(function (item) {

            const show =
                category === "all" ||
                item.dataset.category === category;

            item.hidden = !show;

            if (show) {
                visibleCount++;
            }
        });

        filterButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );
        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    if (filterButtons.length > 0) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                showCategory(button.dataset.filter);

            });
        });

        // Open selected category from portfolio page
        const requestedCategory =
            new URLSearchParams(window.location.search).get("category");

        const validCategory = [...filterButtons].some(function (button) {
            return button.dataset.filter === requestedCategory;
        });

        showCategory(validCategory ? requestedCategory : "all");
    }

    // Image preview
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeButton = document.querySelector(".lightbox-close");

    if (lightbox && lightboxImage) {

        galleryItems.forEach(function (item) {

            const image = item.querySelector("img");

            if (!image) return;

            image.addEventListener("click", function () {

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                lightbox.classList.add("open");

            });
        });

        function closeLightbox() {
            lightbox.classList.remove("open");
        }

        if (closeButton) {
            closeButton.addEventListener("click", closeLightbox);
        }

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        // Close preview using Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeLightbox();
            }
        });
    }

});