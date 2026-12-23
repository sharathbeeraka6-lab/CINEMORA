
/* =====================================
   CINEMORA - MOVIES CATALOG SYSTEM
===================================== */
console.log("CINEMORA MOVIES PAGE JS STARTED");

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Movies Page Loaded");


    // Get HTML elements

    const searchInput = document.getElementById("catalogSearch");
    const genreFilter = document.getElementById("catalogGenre");

    const movieGrid = document.getElementById("catalogGrid");
    const movieCount = document.getElementById("catalogCount");
    const emptyState = document.getElementById("catalogEmpty");


    // Check required elements

    if (!searchInput || !genreFilter || !movieGrid ||
        !movieCount || !emptyState) {

        console.error("Movies catalog elements missing!");
        return;

    }


    // Check movie database

    if (typeof movies === "undefined") {

        console.error("Movie database not loaded!");
        movieCount.textContent = "Unable to load movies.";
        return;

    }


    // Create movie cards

    function createMovieCards() {

        movieGrid.innerHTML = "";

        Object.entries(movies).forEach(function ([id, movie]) {

            const card = document.createElement("a");

            card.className = "movie-card";

            card.href =
                `movie-details.html?movie=${encodeURIComponent(id)}`;


            // Poster placeholder

            const poster = document.createElement("div");

            poster.className = `catalog-poster catalog-${id}`;


            const posterLabel = document.createElement("span");

            posterLabel.textContent = "CINEMORA COLLECTION";


            const posterTitle = document.createElement("h3");

            posterTitle.textContent = movie.title;


            poster.appendChild(posterLabel);
            poster.appendChild(posterTitle);


            // Movie information

            const info = document.createElement("div");

            info.className = "movie-info";


            const title = document.createElement("h3");

            title.textContent = movie.title;


            const details = document.createElement("p");

            details.textContent =
                `${movie.year} · ${movie.genre}`;


            const tag = document.createElement("span");

            tag.className = "movie-tag";

            tag.textContent = "Explore Movie";


            info.appendChild(title);
            info.appendChild(details);
            info.appendChild(tag);


            card.appendChild(poster);
            card.appendChild(info);

            movieGrid.appendChild(card);

        });

    }


    // Search and genre filter

    function filterMovies() {

        const query = searchInput.value
            .toLowerCase()
            .trim();

        const selectedGenre = genreFilter.value.toLowerCase();

        let visibleCount = 0;


        const cards = movieGrid.querySelectorAll(".movie-card");


        cards.forEach(function (card) {

            const title = card.querySelector(".movie-info h3")
                .textContent.toLowerCase();

            const details = card.querySelector(".movie-info p")
                .textContent.toLowerCase();


            const matchesSearch =
                title.includes(query) || details.includes(query);


            const matchesGenre =
                selectedGenre === "" ||
                details.includes(selectedGenre);


            const visible = matchesSearch && matchesGenre;

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

        });


        // Update count

        movieCount.textContent =
            `Showing ${visibleCount} of ${cards.length} movies`;


        // Empty result message

        emptyState.hidden = visibleCount !== 0;

    }


    // Initialize page

    createMovieCards();

    filterMovies();


    // Event listeners

    searchInput.addEventListener("input", filterMovies);

    genreFilter.addEventListener("change", filterMovies);


    console.log("Movie catalog initialized successfully!");

});

