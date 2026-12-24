document.addEventListener("DOMContentLoaded", function () {
  // 1. Get animation ID from URL

  const params = new URLSearchParams(window.location.search);

  const animationId = params.get("animation");

  // 2. Access CINEMORA database

  const library = window.CINEMORA_CONTENT;

  if (!library) {
    console.error("CINEMORA database not loaded!");
    return;
  }

  // 3. Find selected animation

  const animation = library.animation.find(function (item) {
    return item.id === animationId;
  });

  // 4. Handle animation not found

  if (!animation) {
    document.getElementById("animationTitle").textContent =
      "Animation Not Found";

    document.getElementById("animationPosterTitle").textContent = "Not Found";

    document.getElementById("animationDescription").textContent =
      "The requested animation could not be found.";

    return;
  }

  // 5. Display animation information

  document.title = animation.title + " | CINEMORA";

  document.getElementById("animationPosterTitle").textContent = animation.title;

  document.getElementById("animationType").textContent = "ANIMATION";

  document.getElementById("animationTitle").textContent = animation.title;

  document.getElementById("animationYear").textContent =
    animation.year || "Year unavailable";

  document.getElementById("animationLanguage").textContent =
    animation.language || "Language unavailable";

  document.getElementById("animationCountry").textContent =
    animation.country || "Country unavailable";

  document.getElementById("animationGenres").textContent = (
    animation.genres || []
  ).join(" · ");

  document.getElementById("animationDescription").textContent =
    animation.description || "Description coming soon.";

  document.getElementById("animationDirector").textContent =
    animation.director || "Not available";

  document.getElementById("animationStudio").textContent =
    animation.studio || "Not available";

  document.getElementById("animationStoryline").textContent =
    animation.description || "More information coming soon.";

  // 6. Watchlist system

  const watchlistButton = document.getElementById("animationWatchlistButton");

  const watchlistKey = "cinemora-watchlist";

  // Get existing watchlist

  function getWatchlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(watchlistKey) || "[]");

      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Watchlist data error:", error);

      return [];
    }
  }

  // Update watchlist button

  function updateWatchlistButton() {
    const watchlist = getWatchlist();

    const exists = watchlist.some(function (item) {
      return item.id === animation.id;
    });

    watchlistButton.textContent = exists
      ? "♥ Remove from Watchlist"
      : "♡ Add to Watchlist";
  }

  // Add or remove animation

  watchlistButton.addEventListener("click", function () {
    let watchlist = getWatchlist();

    const exists = watchlist.some(function (item) {
      return item.id === animation.id;
    });

    if (exists) {
      watchlist = watchlist.filter(function (item) {
        return item.id !== animation.id;
      });
    } else {
      watchlist.push({
        id: animation.id,
        title: animation.title,
        type: animation.type,
      });
    }

    localStorage.setItem(watchlistKey, JSON.stringify(watchlist));

    updateWatchlistButton();
  });

  // 7. Initialize page

  updateWatchlistButton();

  console.log("CINEMORA Animation Details Loaded:", animation.title);
});
