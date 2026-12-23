
/* ==========================================
   CINEMORA 2.0
   DYNAMIC MOVIE DETAILS SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("CINEMORA Movie Details System Started");


    // STEP 1: GET MOVIE ID FROM URL

    const params = new URLSearchParams(window.location.search);

    const movieId = params.get("movie") || "interstellar";


    // STEP 2: CHECK MOVIE DATA

    if (typeof movies === "undefined") {
        console.error("Movie database not found. Check data.js loading.");
        return;
    }

    const movie = movies[movieId];


    // STEP 3: HANDLE INVALID MOVIE ID

    if (!movie) {

        const main = document.querySelector("main");

        if (main) {
            main.innerHTML = `
                <section class="container section">
                    <h1>Movie Not Found</h1>
                    <p>Sorry, this movie is not available.</p>
                    <a href="../index.html" class="btn-primary">
                        Back to Home
                    </a>
                </section>
            `;
        }

        console.error("Movie not found:", movieId);

        return;
    }


    // STEP 4: UPDATE PAGE TITLE

    document.title = movie.title + " | CINEMORA";


    // STEP 5: HELPER FUNCTION TO UPDATE HTML

    function updateText(elementId, value) {

        const element = document.getElementById(elementId);

        if (element) {
            element.textContent = value || "Not available";
        } else {
            console.warn("HTML element not found:", elementId);
        }

    }


    // STEP 6: DISPLAY MOVIE TITLE

    updateText("posterTitle", movie.title);

    updateText("movieTitle", movie.title);


    // STEP 7: DISPLAY TAGLINE

    updateText("posterTagline", movie.tagline);


    // STEP 8: DISPLAY GENRE

    updateText("movieGenres", movie.genre);

    updateText("movieGenre", movie.genre);

    updateText("factGenre", movie.genre);


    // STEP 9: DISPLAY RELEASE YEAR

    updateText("movieYear", movie.year);

    updateText("factYear", movie.year);


    // STEP 10: DISPLAY MOVIE DESCRIPTION

    updateText("movieDescription", movie.description);

    updateText("movieStoryline", movie.description);


    // STEP 11: DISPLAY DIRECTOR

    updateText("movieDirector", movie.director);


    // STEP 12: DISPLAY CAST AND CREW

    const castGrid = document.getElementById("castGrid");

    if (castGrid) {

        // Clear existing cast cards
        castGrid.innerHTML = "";

        if (Array.isArray(movie.cast) && movie.cast.length > 0) {

            movie.cast.forEach(function (person) {

                // Create cast card
                const castCard = document.createElement("div");

                castCard.className = "cast-card";


                // Create actor name
                const actorName = document.createElement("h3");

                actorName.textContent = person.name;


                // Create character name
                const characterName = document.createElement("p");

                characterName.textContent = person.character;


                // Add content to card
                castCard.appendChild(actorName);

                castCard.appendChild(characterName);


                // Add card to cast grid
                castGrid.appendChild(castCard);

            });

        } else {

            castGrid.textContent = "Cast information not available.";

        }

    }


    // STEP 13: UPDATE BROWSER CONSOLE

    console.log("--------------------------------");

    console.log("Movie loaded successfully!");

    console.log("Movie ID:", movieId);

    console.log("Title:", movie.title);

    console.log("Year:", movie.year);

    console.log("Genre:", movie.genre);

    console.log("Director:", movie.director);

    console.log("Cast members:", movie.cast.length);

    console.log("--------------------------------");


});
