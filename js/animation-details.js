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

  // 6. UNIVERSAL WATCHLIST SYSTEM

  const watchlistButton = document.getElementById("animationWatchlistButton");

  function updateWatchlistButton() {
    const exists = isInWatchlist(animation.id, "animation");

    watchlistButton.textContent = exists
      ? "♥ Remove from Watchlist"
      : "♡ Add to Watchlist";
  }

  watchlistButton.addEventListener("click", function () {
    const exists = isInWatchlist(animation.id, "animation");

    if (exists) {
      removeFromWatchlist(animation.id, "animation");
    } else {
      addToWatchlist({
        id: animation.id,
        title: animation.title,
        type: "animation",
      });
    }

    updateWatchlistButton();
  });

  // 7. RECENTLY VIEWED SYSTEM

  if (window.CINEMORA_RECENTLY_VIEWED) {
    const saved = window.CINEMORA_RECENTLY_VIEWED.add({
      id: animation.id,
      title: animation.title,
      type: "animation",
    });

    if (saved) {
      console.log("Animation added to Recently Viewed");
    }
  } else {
    console.error("Recently Viewed system not loaded!");
  }

  // 8. INITIALIZE PAGE

  updateWatchlistButton();

  console.log("CINEMORA Animation Details Loaded:", animation.title);
});
