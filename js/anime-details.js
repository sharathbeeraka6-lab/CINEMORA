
/* =====================================
   CINEMORA - ANIME DETAILS SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Anime Details Started");

    // Get Anime ID from URL
    const params = new URLSearchParams(window.location.search);

    const animeId = params.get("anime");

    // Get anime database
    const library = window.CINEMORA_CONTENT;

    if (!library) {
        console.error("Anime database not loaded!");
        return;
    }

    // Find selected anime
    const anime = library.anime.find(
        item => item.id === animeId
    );

    // Handle invalid anime ID
    if (!anime) {

        document.querySelector("main").innerHTML = `
            <section class="container section">
                <h1>Anime Not Found</h1>
                <a href="discover.html">Back to Discover</a>
            </section>
        `;

        return;
    }

    // Update page title
    document.title = anime.title + " | CINEMORA";

    // Helper function
    function updateText(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "Not available";
        }

    }

    // Display information
    updateText("animePosterTitle", anime.title);
    updateText("animeTitle", anime.title);

    updateText("animeType", "ANIME COLLECTION");

    updateText("animeYear", anime.year);
    updateText("animeLanguage", anime.language);
    updateText("animeCountry", anime.country);

    updateText("animeGenres", anime.genres.join(" · "));

    updateText("animeDescription", anime.description);
    updateText("animeStoryline", anime.description);

    updateText("animeCreator", anime.creator);
    updateText("animeStudio", anime.studio);

    updateText(
        "animeTagline",
        anime.tagline || "Discover this story on CINEMORA."
    );

    // Display characters
    const characterGrid =
        document.getElementById("animeCharacterGrid");

    if (characterGrid) {

        characterGrid.innerHTML = "";

        const characters = anime.characters || [];

        if (characters.length > 0) {

            characters.forEach(function (character) {

                const card = document.createElement("div");

                card.className = "cast-card";

                const name = document.createElement("h3");
                name.textContent = character.name;

                const role = document.createElement("p");
                role.textContent = character.role || "Character";

                card.appendChild(name);
                card.appendChild(role);

                characterGrid.appendChild(card);

            });

        } else {

            characterGrid.textContent =
                "Character information will be added soon.";

        }

    }


    // Anime Watchlist
    const button = document.getElementById(
        "animeWatchlistButton"
    );

    const STORAGE_KEY = "cinemora-watchlist";

    function getWatchlist() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(saved) ? saved : [];

        } catch (error) {

            console.error(error);
            return [];

        }

    }

    function updateButton() {

        const saved = getWatchlist().includes(animeId);

        button.textContent = saved
            ? "♥ Added to Watchlist"
            : "♡ Add to Watchlist";

        button.classList.toggle("saved", saved);

        button.setAttribute("aria-pressed", String(saved));

    }

    if (button) {

        updateButton();

        button.addEventListener("click", function () {

            let list = getWatchlist();

            if (list.includes(animeId)) {

                list = list.filter(id => id !== animeId);

            } else {

                list.push(animeId);

            }

            try {

                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(list)
                );

                updateButton();

            } catch (error) {

                console.error("Watchlist error:", error);

            }

        });

    }

    console.log("Anime loaded:", anime.title);

});
