
/* =========================================
   CINEMORA 2.0
   UNIVERSAL CONTENT DATABASE
========================================= */

(function () {

    // Check existing movie database
    if (typeof movies === "undefined") {
        console.error("CINEMORA: data.js must load first!");
        return;
    }

    // Convert existing movies into a universal format
    const movieLibrary = Object.entries(movies).map(
        function ([id, movie]) {

            return {
                id: id,
                type: "movie",
                title: movie.title,
                year: Number(movie.year),
                language: movie.language || "Unknown",
                country: movie.country || "Unknown",

                genres: (movie.genre || "")
                    .split("·")
                    .map(item => item.trim()),

                director: movie.director || "",
                description: movie.description || "",
                cast: movie.cast || [],
                poster: movie.poster || ""
            };

        }
    );


    // Initial Anime Library
    const animeLibrary = [

        {
            id: "naruto",
            type: "anime",
            title: "Naruto",
            year: 2002,
            language: "Japanese",
            country: "Japan",
            genres: ["Action", "Adventure"],
            creator: "Masashi Kishimoto",
            studio: "Pierrot",
            description: "A young ninja dreams of becoming the strongest leader of his village.",
            cast: [],
            poster: ""
        },

        {
            id: "attack-on-titan",
            type: "anime",
            title: "Attack on Titan",
            year: 2013,
            language: "Japanese",
            country: "Japan",
            genres: ["Action", "Drama", "Fantasy"],
            creator: "Hajime Isayama",
            description: "Humanity struggles for survival in a world threatened by mysterious giants.",
            cast: [],
            poster: ""
        },

        {
            id: "demon-slayer",
            type: "anime",
            title: "Demon Slayer",
            year: 2019,
            language: "Japanese",
            country: "Japan",
            genres: ["Action", "Fantasy"],
            creator: "Koyoharu Gotouge",
            studio: "ufotable",
            description: "A young swordsman searches for a way to restore his sister's humanity.",
            cast: [],
            poster: ""
        },

        {
            id: "your-name",
            type: "anime",
            title: "Your Name",
            year: 2016,
            language: "Japanese",
            country: "Japan",
            genres: ["Romance", "Fantasy", "Drama"],
            creator: "Makoto Shinkai",
            studio: "CoMix Wave Films",
            description: "Two teenagers experience a mysterious connection across time and distance.",
            cast: [],
            poster: ""
        }

    ];


    // Initial TV Series Library
    const tvSeriesLibrary = [];


    // Initial Animation Library
    const animationLibrary = [];


    // Combine all content categories
    window.CINEMORA_CONTENT = {

        movies: movieLibrary,

        anime: animeLibrary,

        tvSeries: tvSeriesLibrary,

        animation: animationLibrary,

        getAll: function () {

            return [
                ...this.movies,
                ...this.anime,
                ...this.tvSeries,
                ...this.animation
            ];

        }

    };


    console.log("CINEMORA Universal Database Ready");

    console.log(
        "Total content:",
        window.CINEMORA_CONTENT.getAll().length
    );

})();
