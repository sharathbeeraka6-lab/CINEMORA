/* =========================================
   CINEMORA 2.0
   UNIVERSAL PROFILE & WATCHLIST
========================================= */

document.addEventListener("DOMContentLoaded", function () {
  console.log("CINEMORA Universal Profile Started");

  // 1. GET HTML ELEMENTS
  const watchlistGrid = document.getElementById("watchlistGrid");
  const watchlistEmpty = document.getElementById("watchlistEmpty");
  const savedCount = document.getElementById("savedCount");
  const availableCount = document.getElementById("availableCount");

  if (!watchlistGrid || !watchlistEmpty || !savedCount || !availableCount) {
    console.error("Profile elements not found!");
    return;
  }

  // 2. GET CONTENT DATABASE
  const library = window.CINEMORA_CONTENT;

  if (!library) {
    console.error("Content database not loaded!");
    return;
  }

  // 3. GET ALL CONTENT CATEGORIES
  const categories = [
    {
      key: "movies",
      type: "movie",
      items: library.movies,
      page: "movie-details.html",
      parameter: "movie",
    },

    {
      key: "anime",
      type: "anime",
      items: library.anime,
      page: "anime-details.html",
      parameter: "anime",
    },

    {
      key: "tv-series",
      type: "tv-series",
      items: library.tvSeries,
      page: "series-details.html",
      parameter: "series",
    },

    {
      key: "animation",
      type: "animation",
      items: library.animation,
      page: "animation-details.html",
      parameter: "animation",
    },
  ];

  // 4. CREATE CONTENT LOOKUP
  const contentMap = new Map();

  categories.forEach(function (category) {
    if (!Array.isArray(category.items)) return;

    category.items.forEach(function (item) {
      contentMap.set(category.type + ":" + item.id, {
        ...item,
        type: category.type,
        page: category.page,
        parameter: category.parameter,
      });
    });
  });

  // 5. CREATE WATCHLIST CARD
  function createCard(savedItem, content) {
    const card = document.createElement("article");
    card.className = "watchlist-card";

    // Poster
    const poster = document.createElement("div");
    poster.className = "watchlist-poster";

    if (content.poster) {
      const image = document.createElement("img");
      image.src = content.poster;
      image.alt = content.title;
      image.loading = "lazy";

      poster.appendChild(image);
    } else {
      const label = document.createElement("span");
      label.textContent = "CINEMORA COLLECTION";

      const heading = document.createElement("h3");
      heading.textContent = content.title;

      poster.appendChild(label);
      poster.appendChild(heading);
    }

    // Information
    const info = document.createElement("div");
    info.className = "watchlist-info";

    const title = document.createElement("h3");
    title.textContent = content.title;

    const type = document.createElement("p");
    type.textContent = content.type.toUpperCase();

    const details = document.createElement("p");
    details.textContent = [
      content.year || "",
      Array.isArray(content.genres)
        ? content.genres.join(", ")
        : content.genre || "",
    ]
      .filter(Boolean)
      .join(" · ");

    // View details
    const viewLink = document.createElement("a");

    viewLink.href =
      content.page +
      "?" +
      content.parameter +
      "=" +
      encodeURIComponent(savedItem.id);

    viewLink.className = "watchlist-view";
    viewLink.textContent = "View Details →";

    info.appendChild(title);
    info.appendChild(type);
    info.appendChild(details);
    info.appendChild(viewLink);

    // Remove button
    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "remove-watchlist";
    removeButton.textContent = "♥ Remove";

    removeButton.addEventListener("click", function () {
      removeFromWatchlist(savedItem.id, savedItem.type);

      renderWatchlist();
    });

    card.appendChild(poster);
    card.appendChild(info);
    card.appendChild(removeButton);

    return card;
  }

  // 6. RENDER WATCHLIST
  function renderWatchlist() {
    const watchlist = getWatchlist();

    watchlistGrid.innerHTML = "";

    let displayedCount = 0;

    watchlist.forEach(function (savedItem) {
      const content = contentMap.get(savedItem.type + ":" + savedItem.id);

      // Keep saved data even if content is not found
      if (!content) {
        console.warn("Content not found:", savedItem);
        return;
      }

      const card = createCard(savedItem, content);

      watchlistGrid.appendChild(card);

      displayedCount++;
    });

    // Update counters
    savedCount.textContent = watchlist.length;

    availableCount.textContent = contentMap.size;

    // Empty state
    watchlistEmpty.hidden = watchlist.length !== 0;

    watchlistGrid.hidden = watchlist.length === 0;

    if (watchlist.length > 0 && displayedCount === 0) {
      watchlistEmpty.hidden = false;
      watchlistEmpty.querySelector("h3").textContent =
        "Saved content unavailable";
      watchlistEmpty.querySelector("p").textContent =
        "Some saved items are not currently present in the content database.";
    }

    console.log("Watchlist rendered:", displayedCount);
  }

  // 7. INITIALIZE
  renderWatchlist();

  console.log("CINEMORA Universal Profile Ready!");
});
