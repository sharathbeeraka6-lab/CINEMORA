
/* =========================================
   CINEMORA 2.0
   MOVIE STAR RATING SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Rating System Started");


    // 1. Get current movie ID

    const params = new URLSearchParams(window.location.search);

    const movieId = params.get("movie") || "interstellar";


    // 2. Get HTML elements

    const stars = document.querySelectorAll(".rating-star");

    const ratingValue = document.getElementById("ratingValue");

    const ratingMessage = document.getElementById("ratingMessage");

    const clearButton = document.getElementById("clearRating");


    // 3. Check elements

    if (!ratingValue || !ratingMessage ||
        !clearButton || stars.length !== 5) {

        console.error("Rating HTML elements missing!");

        return;

    }


    // 4. Storage key

    const STORAGE_KEY = "cinemora-ratings";


    // 5. Get saved ratings

    function getRatings() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            const ratings = saved ? JSON.parse(saved) : {};

            if (!ratings || typeof ratings !== "object" ||
                Array.isArray(ratings)) {
                return {};
            }

            return ratings;

        } catch (error) {

            console.error("Unable to read ratings:", error);

            return {};

        }

    }


    // 6. Get current movie rating

    function getCurrentRating() {

        const ratings = getRatings();

        const value = Number(ratings[movieId]);

        if (Number.isInteger(value) && value >= 1 && value <= 5) {
            return value;
        }

        return 0;

    }


    // 7. Display saved rating

    function updateRatingUI() {

        const currentRating = getCurrentRating();


        stars.forEach(function (star) {

            const value = Number(star.dataset.rating);

            const isActive = value <= currentRating;

            star.classList.toggle("active", isActive);

            star.setAttribute(
                "aria-pressed",
                String(value === currentRating)
            );

        });


        // Update rating text

        if (currentRating > 0) {

            ratingValue.textContent =
                `Your rating: ${currentRating}/5 stars`;

            ratingMessage.textContent =
                "Your rating is saved on this browser.";

            clearButton.hidden = false;

        } else {

            ratingValue.textContent =
                "Your rating: Not rated yet";

            ratingMessage.textContent =
                "Select a star to rate this movie.";

            clearButton.hidden = true;

        }

    }


    // 8. Save rating

    function saveRating(value) {

        const ratings = getRatings();

        ratings[movieId] = value;

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(ratings)
            );

            updateRatingUI();

            console.log("Rating saved:", movieId, value);

        } catch (error) {

            ratingMessage.textContent =
                "Unable to save your rating in this browser.";

            console.error("Rating save error:", error);

        }

    }


    // 9. Add click events to stars

    stars.forEach(function (star) {

        star.addEventListener("click", function () {

            const selectedRating =
                Number(star.dataset.rating);

            if (selectedRating >= 1 && selectedRating <= 5) {

                saveRating(selectedRating);

            }

        });

    });


    // 10. Remove rating

    clearButton.addEventListener("click", function () {

        const ratings = getRatings();

        delete ratings[movieId];

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(ratings)
            );

            updateRatingUI();

            console.log("Rating removed:", movieId);

        } catch (error) {

            console.error("Unable to remove rating:", error);

        }

    });


    // 11. Load existing rating

    updateRatingUI();


    console.log("Rating System Ready:", movieId);

});
