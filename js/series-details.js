/* =====================================
   CINEMORA 2.0
   TV SERIES DETAILS + WATCHLIST
   + RECENTLY VIEWED
===================================== */

document.addEventListener("DOMContentLoaded", function () {
  console.log("TV Series Details Started");

  // 1. GET SERIES ID
  const params = new URLSearchParams(window.location.search);
  const seriesId = params.get("series");

  // 2. GET UNIVERSAL DATABASE
  const library = window.CINEMORA_CONTENT;

  if (!library) {
    console.error("Content database not loaded!");
    return;
  }

  // 3. FIND SELECTED SERIES
  const series = library.tvSeries.find((item) => item.id === seriesId);

  // 4. HANDLE MISSING SERIES
  if (!series) {
    document.querySelector("main").innerHTML = `
            <section class="container section">
                <h1>Series Not Found</h1>
                <a href="discover.html">Back to Discover</a>
            </section>
        `;
    return;
  }

  // 5. HELPER FUNCTION
  function updateText(id, value) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value || "Not available";
    }
  }

  // 6. DISPLAY SERIES INFORMATION
  document.title = series.title + " | CINEMORA";

  updateText("seriesPosterTitle", series.title);
  updateText("seriesTitle", series.title);
  updateText("seriesYear", series.year);
  updateText("seriesLanguage", series.language);
  updateText("seriesCountry", series.country);

  updateText(
    "seriesGenres",
    Array.isArray(series.genres) ? series.genres.join(" · ") : series.genres,
  );

  updateText("seriesDescription", series.description);
  updateText("seriesCreator", series.creator);
  updateText("seriesStudio", series.studio);
  updateText("seasonCount", series.seasonCount);

  // 7. UNIVERSAL WATCHLIST
  const watchlistButton = document.getElementById("seriesWatchlistButton");

  function updateWatchlistButton() {
    if (!watchlistButton) return;

    const saved = isInWatchlist(series.id, "tv-series");

    watchlistButton.textContent = saved
      ? "♥ Remove from Watchlist"
      : "♡ Add to Watchlist";

    watchlistButton.classList.toggle("saved", saved);

    watchlistButton.setAttribute("aria-pressed", String(saved));
  }

  if (watchlistButton) {
    updateWatchlistButton();

    watchlistButton.addEventListener("click", function () {
      const saved = isInWatchlist(series.id, "tv-series");

      if (saved) {
        removeFromWatchlist(series.id, "tv-series");

        console.log("Series removed from Watchlist");
      } else {
        addToWatchlist({
          id: series.id,
          title: series.title,
          type: "tv-series",
        });

        console.log("Series added to Watchlist");
      }

      updateWatchlistButton();
    });
  } else {
    console.warn("Series Watchlist button not found!");
  }

  // 8. RECENTLY VIEWED
  if (
    window.CINEMORA_RECENTLY_VIEWED &&
    typeof window.CINEMORA_RECENTLY_VIEWED.add === "function"
  ) {
    const saved = window.CINEMORA_RECENTLY_VIEWED.add({
      id: series.id,
      title: series.title,
      type: "tv-series",
    });

    console.log(
      saved
        ? "Series added to Recently Viewed"
        : "Recently Viewed could not be saved",
    );
  } else {
    console.error("Recently Viewed system not loaded!");
  }

  // 9. DISPLAY SEASONS
  const seasonGrid = document.getElementById("seasonGrid");
  const selectedSeason = document.getElementById("selectedSeason");
  const episodeList = document.getElementById("episodeList");

  if (!seasonGrid || !selectedSeason || !episodeList) {
    console.error("Season elements missing!");
    return;
  }

  seasonGrid.innerHTML = "";

  const seasons = Array.isArray(series.seasons) ? series.seasons : [];

  if (seasons.length === 0) {
    episodeList.textContent = "Season information unavailable.";
  } else {
    seasons.forEach(function (season) {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "season-card";
      button.textContent = season.title;

      button.addEventListener("click", function () {
        document
          .querySelectorAll(".season-card")
          .forEach((card) => card.classList.remove("active"));

        button.classList.add("active");

        selectedSeason.textContent = season.title;

        episodeList.innerHTML = "";

        if (Array.isArray(season.episodes) && season.episodes.length > 0) {
          season.episodes.forEach(function (episode) {
            const item = document.createElement("div");
            item.className = "episode-item";

            const title = document.createElement("h3");
            title.textContent = episode.title;

            const number = document.createElement("p");
            number.textContent = "Episode " + episode.number;

            item.appendChild(number);
            item.appendChild(title);

            episodeList.appendChild(item);
          });
        } else {
          episodeList.textContent = "Episode information is not available yet.";
        }
      });

      seasonGrid.appendChild(button);
    });
  }

  // 10. SUCCESS
  console.log("--------------------------------");
  console.log("Series loaded:", series.title);
  console.log("Available seasons:", seasons.length);
  console.log("Universal Watchlist Ready!");
  console.log("Recently Viewed Ready!");
  console.log("--------------------------------");
});
