/* =========================================
   CINEMORA 2.0
   UNIVERSAL RECENTLY VIEWED SYSTEM
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "cinemora-recently-viewed";
  const MAX_ITEMS = 20;

  function getRecentlyViewed() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("Recently Viewed Error:", error);
      return [];
    }
  }

  function addRecentlyViewed(item) {
    if (!item || !item.id || !item.title || !item.type) {
      console.error("Invalid content item.");
      return false;
    }

    const history = getRecentlyViewed();

    const updatedHistory = history.filter(
      (saved) => saved.id !== item.id || saved.type !== item.type,
    );

    updatedHistory.unshift({
      id: item.id,
      title: item.title,
      type: item.type,
      viewedAt: Date.now(),
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedHistory.slice(0, MAX_ITEMS)),
      );

      return true;
    } catch (error) {
      console.error("Unable to save recently viewed:", error);
      return false;
    }
  }

  function clearRecentlyViewed() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.CINEMORA_RECENTLY_VIEWED = {
    getAll: getRecentlyViewed,
    add: addRecentlyViewed,
    clear: clearRecentlyViewed,
  };

  console.log("CINEMORA Recently Viewed System Ready!");
})();
