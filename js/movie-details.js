/* =========================================
   CINEMORA 2.0
   MOVIE DETAILS + UNIVERSAL WATCHLIST
   + RECENTLY VIEWED
========================================= */

document.addEventListener("DOMContentLoaded", function () {
  console.log("CINEMORA Movie Details Started");

  // 1. GET MOVIE ID
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("movie") || "interstellar";

  // 2. CHECK DATABASE
  if (typeof movies === "undefined") {
    console.error("Movie database not loaded!");
    return;
  }

  const movie = movies[movieId];

  if (!movie) {
    const main = document.querySelector("main");

    if (main) {
      main.innerHTML = `
                <section class="container section">
                    <h1>Movie Not Found</h1>
                    <a href="../index.html">Back to Home</a>
                </section>
            `;
    }
    return;
  }

  // 3. BROWSER TITLE
  document.title = movie.title + " | CINEMORA";

  // 4. UPDATE TEXT
  function updateText(id, value) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value || "Not available";
    }
  }

  // 5. DISPLAY MOVIE DETAILS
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

  // 6. DISPLAY CAST
  const castGrid = document.getElementById("castGrid");

  if (castGrid) {
    castGrid.innerHTML = "";

    if (Array.isArray(movie.cast)) {
      movie.cast.forEach(function (person) {
        const card = document.createElement("div");
        card.className = "cast-card";

        const actor = document.createElement("h3");
        actor.textContent = person.name || "Unknown";

        const character = document.createElement("p");
        character.textContent = person.character || "Not available";

        card.appendChild(actor);
        card.appendChild(character);

        castGrid.appendChild(card);
      });
    }
  }

  // 7. UNIVERSAL WATCHLIST
  const watchlistButton = document.getElementById("watchlistButton");

  function updateWatchlistButton() {
    if (!watchlistButton) return;

    const saved = isInWatchlist(movieId, "movie");

    watchlistButton.textContent = saved
      ? "♥ Remove from Watchlist"
      : "♡ Add to Watchlist";

    watchlistButton.classList.toggle("saved", saved);

    watchlistButton.setAttribute("aria-pressed", String(saved));
  }

  if (watchlistButton) {
    updateWatchlistButton();

    watchlistButton.addEventListener("click", function () {
      const saved = isInWatchlist(movieId, "movie");

      if (saved) {
        removeFromWatchlist(movieId, "movie");

        console.log("Movie removed from Watchlist");
      } else {
        addToWatchlist({
          id: movieId,
          title: movie.title,
          type: "movie",
        });

        console.log("Movie added to Watchlist");
      }

      updateWatchlistButton();
    });
  } else {
    console.warn("Watchlist button not found!");
  }

  // 8. RECENTLY VIEWED
  if (
    window.CINEMORA_RECENTLY_VIEWED &&
    typeof window.CINEMORA_RECENTLY_VIEWED.add === "function"
  ) {
    const saved = window.CINEMORA_RECENTLY_VIEWED.add({
      id: movieId,
      title: movie.title,
      type: "movie",
    });

    console.log(
      saved
        ? "Movie added to Recently Viewed"
        : "Recently Viewed could not be saved",
    );
  } else {
    console.error("Recently Viewed system not loaded!");
  }

  // 9. SUCCESS
  console.log("--------------------------------");
  console.log("Movie loaded successfully!");
  console.log("Movie ID:", movieId);
  console.log("Title:", movie.title);
  console.log("Year:", movie.year);
  console.log("Director:", movie.director);
  console.log(
    "Cast members:",
    Array.isArray(movie.cast) ? movie.cast.length : 0,
  );
  console.log("Universal Watchlist Ready!");
  console.log("Recently Viewed Ready!");
  console.log("--------------------------------");
});
