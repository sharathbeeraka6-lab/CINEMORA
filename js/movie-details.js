
/* =========================================
   CINEMORA 2.0
   MOVIE DETAILS + WATCHLIST SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Movie Details System Started");

    // 1. Get movie ID from URL
    const params = new URLSearchParams(window.location.search);

    const movieId = params.get("movie") || "interstellar";

    // 2. Check movie database
    if (typeof movies === "undefined") {
        console.error("Movie database not loaded!");
        return;
    }

    const movie = movies[movieId];

    if (!movie) {
        document.querySelector("main").innerHTML = `
            <section class="container section">
                <h1>Movie Not Found</h1>
                <a href="../index.html">Back to Home</a>
            </section>
        `;
        return;
    }

    // 3. Update browser title
    document.title = movie.title + " | CINEMORA";

    // 4. Helper function
    function updateText(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "Not available";
        }
    }

    // 5. Display movie information
    updateText("posterTitle", movie.title);
    updateText("posterTagline", movie.tagline);

    updateText("movieTitle", movie.title);
    updateText("movieGenres", movie.genre);
    updateText("movieGenre", movie.genre);

    updateText("movieYear", movie.year);
    updateText("movieDescription", movie.description);
    updateText("movieStoryline", movie.description);

    updateText("movieDirector", movie.director);
    updateText("factYear", movie.year);
    updateText("factGenre", movie.genre);

    // 6. Display cast members
    const castGrid = document.getElementById("castGrid");

    if (castGrid) {
        castGrid.innerHTML = "";

        if (Array.isArray(movie.cast)) {
            movie.cast.forEach(function (person) {

                const card = document.createElement("div");
                card.className = "cast-card";

                const actor = document.createElement("h3");
                actor.textContent = person.name;

                const character = document.createElement("p");
                character.textContent = person.character;

                card.appendChild(actor);
                card.appendChild(character);

                castGrid.appendChild(card);

            });
        }
    }

    // =====================================
    // 7. WATCHLIST SYSTEM
    // =====================================

    const STORAGE_KEY = "cinemora-watchlist";

    const watchlistButton =
        document.getElementById("watchlistButton");

    // Read saved watchlist
    function getWatchlist() {

        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            const list = saved ? JSON.parse(saved) : [];

            return Array.isArray(list) ? list : [];

        } catch (error) {
            console.error("Watchlist read error:", error);
            return [];
        }
    }

    // Update button
    function updateButton() {

        if (!watchlistButton) return;

        const watchlist = getWatchlist();

        const isSaved = watchlist.includes(movieId);

        watchlistButton.textContent = isSaved
            ? "♥ Added to Watchlist"
            : "♡ Add to Watchlist";

        watchlistButton.classList.toggle("saved", isSaved);

        watchlistButton.setAttribute(
            "aria-pressed",
            String(isSaved)
        );
    }

    // Button click
    if (watchlistButton) {

        watchlistButton.addEventListener("click", function () {

            let watchlist = getWatchlist();

            if (watchlist.includes(movieId)) {

                watchlist = watchlist.filter(
                    id => id !== movieId
                );

                console.log("Movie removed from Watchlist");

            } else {

                watchlist.push(movieId);

                console.log("Movie added to Watchlist");

            }

            try {

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(watchlist)
                );

                updateButton();

            } catch (error) {

                console.error("Watchlist save error:", error);

            }

        });

        updateButton();

    } else {

        console.warn("Watchlist button not found!");

    }

    // 8. Success message
    console.log("--------------------------------");
    console.log("Movie loaded successfully!");
    console.log("Movie ID:", movieId);
    console.log("Title:", movie.title);
    console.log("Year:", movie.year);
    console.log("Director:", movie.director);
    console.log("Cast members:", movie.cast.length);
    console.log("Watchlist System Ready!");
    console.log("--------------------------------");

});
