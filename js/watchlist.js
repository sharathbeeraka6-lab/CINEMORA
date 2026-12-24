// CINEMORA UNIVERSAL WATCHLIST SYSTEM

const WATCHLIST_KEY = "cinemora-watchlist";

// Get watchlist
function getWatchlist() {
  try {
    return JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
  } catch (error) {
    return [];
  }
}

// Add content
function addToWatchlist(item) {
  const watchlist = getWatchlist();

  const exists = watchlist.some(
    (saved) => saved.id === item.id && saved.type === item.type,
  );

  if (exists) {
    return false;
  }

  watchlist.push({
    id: item.id,
    title: item.title,
    type: item.type,
  });

  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  return true;
}

// Remove content
function removeFromWatchlist(id, type) {
  const watchlist = getWatchlist();

  const updated = watchlist.filter(
    (item) => !(item.id === id && item.type === type),
  );

  localStorage.setItem(WATCHLIST_KEY, JSON.stringify(updated));
  return updated;
}

// Check content
function isInWatchlist(id, type) {
  return getWatchlist().some((item) => item.id === id && item.type === type);
}

console.log("CINEMORA Universal Watchlist Ready!");
