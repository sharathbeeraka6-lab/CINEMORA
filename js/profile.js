
/* =========================================
   CINEMORA 2.0
   PROFILE AND WATCHLIST DASHBOARD
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Profile System Started");

    // 1. Get HTML elements

    const watchlistGrid =
        document.getElementById("watchlistGrid");

    const watchlistEmpty =
        document.getElementById("watchlistEmpty");

    const savedCount =
        document.getElementById("savedCount");

    const availableCount =
        document.getElementById("availableCount");


    // 2. Check required HTML elements

    if (!watchlistGrid || !watchlistEmpty ||
        !savedCount || !availableCount) {

        console.error("Profile elements not found!");
        return;

    }


    // 3. Check movie database

    if (typeof movies === "undefined") {

        console.error("Movie database not loaded!");
        return;

    }


    // 4. LocalStorage key

    const STORAGE_KEY = "cinemora-watchlist";


    // 5. Get saved movies

    function getWatchlist() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            const list = saved ? JSON.parse(saved) : [];

            return Array.isArray(list) ? list : [];

        } catch (error) {

            console.error("Watchlist loading error:", error);

            return [];

        }

    }


    // 6. Create movie card

    function createMovieCard(id, movie) {

        const card = document.createElement("article");

        card.className = "watchlist-card";


        // Poster

        const poster = document.createElement("div");

        poster.className =
            "watchlist-poster poster-" + id;


        const label = document.createElement("span");

        label.textContent = "CINEMORA COLLECTION";


        const posterTitle = document.createElement("h3");

        posterTitle.textContent = movie.title;


        poster.appendChild(label);

        poster.appendChild(posterTitle);


        // Movie information

        const info = document.createElement("div");

        info.className = "watchlist-info";


        const title = document.createElement("h3");

        title.textContent = movie.title;


        const details = document.createElement("p");

        details.textContent =
            movie.year + " · " + movie.genre;


        // Open movie details

        const viewLink = document.createElement("a");

        viewLink.href =
            "movie-details.html?movie=" + encodeURIComponent(id);

        viewLink.className = "watchlist-view";

        viewLink.textContent = "View Details →";


        info.appendChild(title);

        info.appendChild(details);

        info.appendChild(viewLink);


        // Remove button

        const removeButton = document.createElement("button");

        removeButton.type = "button";

        removeButton.className = "remove-watchlist";

        removeButton.textContent = "♥ Remove";


        removeButton.addEventListener("click", function () {

            removeMovie(id);

        });


        // Assemble card

        card.appendChild(poster);

        card.appendChild(info);

        card.appendChild(removeButton);


        return card;

    }


    // 7. Remove movie

    function removeMovie(id) {

        const watchlist = getWatchlist();

        const updatedList = watchlist.filter(
            movieId => movieId !== id
        );

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedList)
            );

            renderWatchlist();

            console.log("Movie removed:", id);

        } catch (error) {

            console.error("Unable to update watchlist:", error);

        }

    }


    // 8. Render complete watchlist

    function renderWatchlist() {

        const watchlist = getWatchlist();

        watchlistGrid.innerHTML = "";


        // Ignore invalid movie IDs

        const validMovies = watchlist.filter(
            id => Object.prototype.hasOwnProperty.call(movies, id)
        );


        // Update LocalStorage if invalid entries exist

        if (validMovies.length !== watchlist.length) {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(validMovies)
            );

        }


        // Update counters

        savedCount.textContent = validMovies.length;

        availableCount.textContent =
            Object.keys(movies).length;


        // Empty state

        watchlistEmpty.hidden = validMovies.length !== 0;

        watchlistGrid.hidden = validMovies.length === 0;


        // Create cards

        validMovies.forEach(function (id) {

            const movie = movies[id];

            const card = createMovieCard(id, movie);

            watchlistGrid.appendChild(card);

        });

    }


    // 9. Initialize profile

    renderWatchlist();


    console.log("Profile Dashboard Loaded Successfully");

});

