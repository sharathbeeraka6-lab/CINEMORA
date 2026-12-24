
/* =====================================
   CINEMORA - TV SERIES DETAILS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("TV Series Details Started");

    // Get series ID from URL
    const params = new URLSearchParams(window.location.search);
    const seriesId = params.get("series");

    // Get universal database
    const library = window.CINEMORA_CONTENT;

    if (!library) {
        console.error("Content database not loaded!");
        return;
    }

    // Find selected series
    const series = library.tvSeries.find(
        item => item.id === seriesId
    );

    // Handle missing series
    if (!series) {

        document.querySelector("main").innerHTML = `
            <section class="container section">
                <h1>Series Not Found</h1>
                <a href="discover.html">Back to Discover</a>
            </section>
        `;

        return;
    }

    // Helper function
    function updateText(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "Not available";
        }

    }

    // Display series information
    document.title = series.title + " | CINEMORA";

    updateText("seriesPosterTitle", series.title);
    updateText("seriesTitle", series.title);
    updateText("seriesYear", series.year);
    updateText("seriesLanguage", series.language);
    updateText("seriesCountry", series.country);

    updateText(
        "seriesGenres",
        series.genres.join(" · ")
    );

    updateText("seriesDescription", series.description);
    updateText("seriesCreator", series.creator);
    updateText("seriesStudio", series.studio);
    updateText("seasonCount", series.seasonCount);

    // Display seasons
    const seasonGrid = document.getElementById("seasonGrid");

    const selectedSeason = document.getElementById("selectedSeason");

    const episodeList = document.getElementById("episodeList");

    if (!seasonGrid || !selectedSeason || !episodeList) {
        console.error("Season elements missing!");
        return;
    }

    seasonGrid.innerHTML = "";

    const seasons = series.seasons || [];

    if (seasons.length === 0) {

        episodeList.textContent = "Season information unavailable.";

    } else {

        seasons.forEach(function (season) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "season-card";
            button.textContent = season.title;

            button.addEventListener("click", function () {

                document.querySelectorAll(".season-card")
                    .forEach(card => card.classList.remove("active"));

                button.classList.add("active");

                selectedSeason.textContent = season.title;

                // Show episode information when available
                episodeList.innerHTML = "";

                if (
                    Array.isArray(season.episodes) &&
                    season.episodes.length > 0
                ) {

                    season.episodes.forEach(function (episode) {

                        const item = document.createElement("div");
                        item.className = "episode-item";

                        const title = document.createElement("h3");
                        title.textContent = episode.title;

                        const number = document.createElement("p");
                        number.textContent =
                            "Episode " + episode.number;

                        item.appendChild(number);
                        item.appendChild(title);

                        episodeList.appendChild(item);

                    });

                } else {

                    episodeList.textContent =
                        "Episode information is not available yet.";

                }

            });

            seasonGrid.appendChild(button);

        });

    }

    console.log("Series loaded:", series.title);
    console.log("Available seasons:", seasons.length);

});

