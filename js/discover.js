
/* =========================================
   CINEMORA 2.0
   GLOBAL ENTERTAINMENT DISCOVERY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Global Discover Started");


    // 1. GET HTML ELEMENTS

    const searchInput = document.getElementById("globalSearch");
    const typeFilter = document.getElementById("contentType");
    const genreFilter = document.getElementById("globalGenre");

    const contentGrid = document.getElementById("globalGrid");
    const contentCount = document.getElementById("globalCount");
    const emptyMessage = document.getElementById("globalEmpty");


    // 2. CHECK HTML ELEMENTS

    if (
        !searchInput ||
        !typeFilter ||
        !genreFilter ||
        !contentGrid ||
        !contentCount ||
        !emptyMessage
    ) {
        console.error("Discover HTML elements missing!");
        return;
    }


    // 3. GET UNIVERSAL DATABASE

    const library = window.CINEMORA_CONTENT;

    if (!library || typeof library.getAll !== "function") {

        console.error("CINEMORA database not loaded!");

        contentCount.textContent =
            "Unable to load entertainment database.";

        return;

    }


    const allContent = library.getAll();


    // 4. NORMALIZE SEARCH TEXT

    function normalizeText(value) {

        return String(value || "")
            .toLowerCase()
            .trim();

    }


    // 5. CREATE CONTENT CARD

    function createContentCard(item) {

        const card = document.createElement("article");

        card.className = "content-card";


        // Content poster placeholder

        const poster = document.createElement("div");

        poster.className =
            `content-poster type-${item.type}`;


        // Content type badge

        const badge = document.createElement("span");

        badge.className = "content-badge";

        badge.textContent =
            item.type.replace("-", " ").toUpperCase();


        // Poster title

        const posterTitle = document.createElement("h3");

        posterTitle.textContent = item.title;


        poster.appendChild(badge);
        poster.appendChild(posterTitle);


        // Content information

        const info = document.createElement("div");

        info.className = "content-info";


        const title = document.createElement("h3");

        title.textContent = item.title;


        const genres = Array.isArray(item.genres)
            ? item.genres.join(" · ")
            : "";


        const details = document.createElement("p");

        details.textContent =
            `${item.year || "Year unknown"} · ${genres}`;


        const language = document.createElement("span");

        language.textContent =
            item.language || "Language not specified";


        info.appendChild(title);
        info.appendChild(details);
        info.appendChild(language);


        // Movie details link

        if (item.type === "movie") {

            const link = document.createElement("a");

            link.href =
                `movie-details.html?movie=${encodeURIComponent(item.id)}`;

            link.className = "watchlist-view";

            link.textContent = "View Details →";

            info.appendChild(link);

        } 
        else if (item.type === "anime") {
            
            const link = document.createElement("a");

            link.href =
            `anime-details.html?anime=${encodeURIComponent(item.id)}`;

            link.className = "watchlist-view";

            link.textContent = "View Anime Details →";

            info.appendChild(link);
        }
        else {

            const status = document.createElement("span");

            status.textContent = "Details coming soon";

            info.appendChild(status);

        }


        card.appendChild(poster);
        card.appendChild(info);

        return card;

    }


    // 6. DISPLAY ALL CONTENT

    function renderContent() {

        contentGrid.innerHTML = "";

        allContent.forEach(function (item) {

            const card = createContentCard(item);

            contentGrid.appendChild(card);

        });

        filterContent();

    }


    // 7. SEARCH AND FILTER

    function filterContent() {

        const query = normalizeText(searchInput.value);

        const selectedType = typeFilter.value;

        const selectedGenre =
            normalizeText(genreFilter.value);


        const cards =
            contentGrid.querySelectorAll(".content-card");

        let visibleCount = 0;


        cards.forEach(function (card, index) {

            const item = allContent[index];

            const searchableText = [

                item.title,
                item.language,
                item.country,
                item.year,
                item.director,
                item.creator,
                item.studio,

                ...(item.genres || [])

            ].join(" ");

            
            // Search filter

            const matchesSearch =
                normalizeText(searchableText).includes(query);


            // Content type filter

            const matchesType =
                selectedType === "all" ||
                item.type === selectedType;


            // Genre filter

            const matchesGenre =
                selectedGenre === "" ||
                (item.genres || []).some(function (genre) {

                    return normalizeText(genre) === selectedGenre;

                });


            // Final result

            const shouldShow =
                matchesSearch &&
                matchesType &&
                matchesGenre;


            card.hidden = !shouldShow;


            if (shouldShow) {
                visibleCount++;
            }

        });


        // Update result count

        contentCount.textContent =
            `Showing ${visibleCount} of ${allContent.length} titles`;


        // Empty message

        emptyMessage.hidden = visibleCount !== 0;

    }


    // 8. EVENT LISTENERS

    searchInput.addEventListener("input", filterContent);

    typeFilter.addEventListener("change", filterContent);

    genreFilter.addEventListener("change", filterContent);


    // 9. INITIALIZE PAGE

    renderContent();


    console.log("Global Discover Ready!");

    console.log("Total content:", allContent.length);

    console.log("Movies:", library.movies.length);

    console.log("Anime:", library.anime.length);

});

