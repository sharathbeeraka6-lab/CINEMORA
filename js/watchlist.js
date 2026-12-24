/* =========================================
   CINEMORA 2.0
   UNIVERSAL WATCHLIST SYSTEM
========================================= */

const WATCHLIST_KEY = "cinemora-watchlist";

// 1. GET AND NORMALIZE WATCHLIST
function getWatchlist() {
  try {
    const stored = JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];

    if (!Array.isArray(stored)) {
      return [];
    }

    // Convert old string IDs into new objects
    const normalized = stored
      .filter((item) => typeof item === "string" || (item && item.id))
      .map((item) => {
        if (typeof item === "string") {
          return {
            id: item,
            title: item,
            type: "movie",
          };
        }

        return {
          id: item.id,
          title: item.title || item.id,
          type: item.type || "movie",
        };
      });

    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(normalized));

    return normalized;
  } catch (error) {
    console.error("Watchlist read error:", error);
    return [];
  }
}

// 2. ADD CONTENT
function addToWatchlist(item) {
  if (!item || !item.id || !item.type) {
    console.error("Invalid watchlist item!");
    return false;
  }

  const watchlist = getWatchlist();

  const exists = watchlist.some(
    (saved) => saved.id === item.id && saved.type === item.type,
  );

  if (exists) {
    console.log("Already in Watchlist!");
    return false;
  }

  watchlist.push({
    id: item.id,
    title: item.title || item.id,
    type: item.type,
  });

  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));

    console.log("Added to Watchlist:", item.title);
    return true;
  } catch (error) {
    console.error("Watchlist save error:", error);
    return false;
  }
}

// 3. REMOVE CONTENT
function removeFromWatchlist(id, type) {
  const watchlist = getWatchlist();

  const updated = watchlist.filter(
    (item) => !(item.id === id && item.type === type),
  );

  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));

    return updated;
  } catch (error) {
    console.error("Watchlist remove error:", error);
    return watchlist;
  }
}

// 4. CHECK CONTENT
function isInWatchlist(id, type) {
  return getWatchlist().some((item) => item.id === id && item.type === type);
}

// 5. INITIALIZE
console.log("CINEMORA Universal Watchlist Ready!");
