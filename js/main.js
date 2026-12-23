
// =====================================
// CINEMORA 2.0 - MOVIE SEARCH SYSTEM
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("movieSearch");
    const genreFilter = document.getElementById("genreFilter");

    const movieCards = document.querySelectorAll(".movie-card");

    const movieCount = document.getElementById("movieCount");
    const emptyState = document.getElementById("emptyState");

    // Stop safely if this page does not contain movie search
    if (!searchInput || !genreFilter || !movieCount || !emptyState) {
        console.log("Movie search is not available on this page.");
        return;
    }

    // Normalize text for searching
    function normalizeText(text) {
        return text.toLowerCase().trim().replace(/\s+/g, " ");
    }

    // Movie filtering function
    function filterMovies() {

        const searchText = normalizeText(searchInput.value);
        const selectedGenre = genreFilter.value;

        let visibleCount = 0;

        movieCards.forEach(function (card) {

            // Get movie title safely
            const title =
                card.dataset.title ||
                card.querySelector("h3")?.textContent ||
                "";

            // Get movie genre safely
            const genre = card.dataset.genre || "";

            const normalizedTitle = normalizeText(title);

            // Search by title
            const matchesSearch =
                normalizedTitle.includes(searchText);

            // Filter by genre
            const matchesGenre =
                selectedGenre === "" || genre === selectedGenre;

            // Display or hide movie card
            const shouldShow = matchesSearch && matchesGenre;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Update movie count
        movieCount.textContent =
            `Showing ${visibleCount} movies`;

        // Display empty message when no movies match
        emptyState.hidden = visibleCount !== 0;

    }

    // Handle missing poster images
    document.querySelectorAll(".movie-poster img").forEach(function (img) {

        img.addEventListener("error", function () {
            img.hidden = true;
        });

    });

    // Search events
    searchInput.addEventListener("input", filterMovies);

    // Genre filter event
    genreFilter.addEventListener("change", filterMovies);

    // Display all movies initially
    filterMovies();

    console.log("CINEMORA Movie Search Loaded Successfully!");

});
