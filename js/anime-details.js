/* =====================================
   CINEMORA 2.0
   ANIME DETAILS + UNIVERSAL WATCHLIST
   + RECENTLY VIEWED
===================================== */

document.addEventListener("DOMContentLoaded", function () {
  console.log("CINEMORA Anime Details Started");

  // 1. GET ANIME ID
  const params = new URLSearchParams(window.location.search);
  const animeId = params.get("anime");

  // 2. GET ANIME DATABASE
  const library = window.CINEMORA_CONTENT;

  if (!library) {
    console.error("Anime database not loaded!");
    return;
  }

  // 3. FIND ANIME
  const anime = library.anime.find((item) => item.id === animeId);

  if (!anime) {
    document.querySelector("main").innerHTML = `
            <section class="container section">
                <h1>Anime Not Found</h1>
                <a href="discover.html">Back to Discover</a>
            </section>
        `;
    return;
  }

  // 4. BROWSER TITLE
  document.title = anime.title + " | CINEMORA";

  // 5. UPDATE TEXT
  function updateText(id, value) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value || "Not available";
    }
  }

  // 6. DISPLAY ANIME DETAILS
  updateText("animePosterTitle", anime.title);
  updateText("animeTitle", anime.title);

  updateText("animeType", "ANIME COLLECTION");

  updateText("animeYear", anime.year);
  updateText("animeLanguage", anime.language);
  updateText("animeCountry", anime.country);

  updateText(
    "animeGenres",
    Array.isArray(anime.genres) ? anime.genres.join(" · ") : anime.genres,
  );

  updateText("animeDescription", anime.description);
  updateText("animeStoryline", anime.description);

  updateText("animeCreator", anime.creator);
  updateText("animeStudio", anime.studio);

  updateText(
    "animeTagline",
    anime.tagline || "Discover this story on CINEMORA.",
  );

  // 7. DISPLAY CHARACTERS
  const characterGrid = document.getElementById("animeCharacterGrid");

  if (characterGrid) {
    characterGrid.innerHTML = "";

    const characters = anime.characters || [];

    if (characters.length > 0) {
      characters.forEach(function (character) {
        const card = document.createElement("div");
        card.className = "cast-card";

        const name = document.createElement("h3");
        name.textContent = character.name || "Unknown";

        const role = document.createElement("p");
        role.textContent = character.role || "Character";

        card.appendChild(name);
        card.appendChild(role);

        characterGrid.appendChild(card);
      });
    } else {
      characterGrid.textContent = "Character information will be added soon.";
    }
  }

  // 8. UNIVERSAL WATCHLIST
  const button = document.getElementById("animeWatchlistButton");

  function updateButton() {
    if (!button) return;

    const saved = isInWatchlist(anime.id, "anime");

    button.textContent = saved
      ? "♥ Remove from Watchlist"
      : "♡ Add to Watchlist";

    button.classList.toggle("saved", saved);

    button.setAttribute("aria-pressed", String(saved));
  }

  if (button) {
    updateButton();

    button.addEventListener("click", function () {
      const saved = isInWatchlist(anime.id, "anime");

      if (saved) {
        removeFromWatchlist(anime.id, "anime");

        console.log("Anime removed from Watchlist");
      } else {
        addToWatchlist({
          id: anime.id,
          title: anime.title,
          type: "anime",
        });

        console.log("Anime added to Watchlist");
      }

      updateButton();
    });
  }

  // 9. RECENTLY VIEWED
  if (
    window.CINEMORA_RECENTLY_VIEWED &&
    typeof window.CINEMORA_RECENTLY_VIEWED.add === "function"
  ) {
    const saved = window.CINEMORA_RECENTLY_VIEWED.add({
      id: anime.id,
      title: anime.title,
      type: "anime",
    });

    console.log(
      saved
        ? "Anime added to Recently Viewed"
        : "Recently Viewed could not be saved",
    );
  } else {
    console.error("Recently Viewed system not loaded!");
  }

  // 10. SUCCESS
  console.log("--------------------------------");
  console.log("Anime loaded successfully!");
  console.log("Anime ID:", anime.id);
  console.log("Title:", anime.title);
  console.log("Universal Watchlist Ready!");
  console.log("Recently Viewed Ready!");
  console.log("--------------------------------");
});
