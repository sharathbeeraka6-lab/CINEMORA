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
  const movieLibrary = Object.entries(movies).map(function ([id, movie]) {
    return {
      id: id,
      type: "movie",
      title: movie.title,
      year: Number(movie.year),
      language: movie.language || "Unknown",
      country: movie.country || "Unknown",

      genres: (movie.genre || "").split("·").map((item) => item.trim()),

      director: movie.director || "",
      description: movie.description || "",
      cast: movie.cast || [],
      poster: movie.poster || "",
    };
  });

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
      description:
        "A young ninja dreams of becoming the strongest leader of his village.",
      cast: [],
      poster:
        "https://naruto-official.com/special/anime_gallery/anime-gallery1.webp",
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
      description:
        "Humanity struggles for survival in a world threatened by mysterious giants.",
      cast: [],
      poster:
        "https://aot-portal.com/wp/wp-content/uploads/2024/11/animation_tv_sf_img-scaled-1600x2259.webp",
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
      description:
        "A young swordsman searches for a way to restore his sister's humanity.",
      cast: [],
      poster: "",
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
      description:
        "Two teenagers experience a mysterious connection across time and distance.",
      cast: [],
      poster:
        "https://www.impawards.com/intl/japan/2016/posters/kimi_no_na_wa.jpg",
    },
  ];

  // Initial TV Series Library
  const tvSeriesLibrary = [
    {
      id: "breaking-bad",
      type: "tv-series",
      title: "Breaking Bad",
      year: 2008,
      language: "English",
      country: "United States",
      genres: ["Crime", "Drama", "Thriller"],
      creator: "Vince Gilligan",
      studio: "AMC",
      description:
        "A chemistry teacher enters the world of crime after a life-changing diagnosis.",
      seasonCount: 5,

      seasons: [
        { number: 1, title: "Season 1" },
        { number: 2, title: "Season 2" },
        { number: 3, title: "Season 3" },
        { number: 4, title: "Season 4" },
        { number: 5, title: "Season 5" },
      ],
    },

    {
      id: "friends",
      type: "tv-series",
      title: "Friends",
      year: 1994,
      language: "English",
      country: "United States",
      genres: ["Comedy", "Romance"],
      creator: "David Crane and Marta Kauffman",
      studio: "Warner Bros. Television",
      description:
        "The lives, friendships and relationships of six friends living in New York City.",
      seasonCount: 10,

      seasons: Array.from({ length: 10 }, function (_, index) {
        return {
          number: index + 1,
          title: "Season " + (index + 1),
        };
      }),
    },
  ];

  // Initial Animation Library
  const animationLibrary = [
    {
      id: "into-the-spider-verse",
      type: "animation",
      title: "Spider-Man: Into the Spider-Verse",
      year: 2018,
      language: "English",
      country: "United States",
      genres: ["Action", "Adventure", "Sci-Fi"],
      director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
      studio: "Sony Pictures Animation",
      description:
        "Miles Morales discovers a world of different Spider-People and learns what it means to be a hero.",
      cast: [],
      poster: "",
    },

    {
      id: "inside-out",
      type: "animation",
      title: "Inside Out",
      year: 2015,
      language: "English",
      country: "United States",
      genres: ["Comedy", "Adventure", "Family"],
      director: "Pete Docter",
      studio: "Pixar Animation Studios",
      description:
        "A young girl's emotions navigate the challenges of growing up.",
      cast: [],
      poster: "",
    },

    {
      id: "coco",
      type: "animation",
      title: "Coco",
      year: 2017,
      language: "English",
      country: "United States",
      genres: ["Adventure", "Family", "Fantasy"],
      director: "Lee Unkrich",
      studio: "Pixar Animation Studios",
      description:
        "A young musician explores his family's history through a magical journey.",
      cast: [],
      poster: "",
    },

    {
      id: "arjun-warrior-prince",
      type: "animation",
      title: "Arjun: The Warrior Prince",
      year: 2012,
      language: "Hindi",
      country: "India",
      genres: ["Action", "Adventure", "Mythology"],
      director: "Arnab Chaudhuri",
      studio: "UTV Motion Pictures",
      description:
        "An animated retelling of the early life and journey of Arjuna from the Mahabharata.",
      cast: [],
      poster: "",
    },

    {
      id: "lion-king",
      type: "animation",
      title: "The Lion King",
      year: 1994,
      language: "English",
      country: "United States",
      genres: ["Adventure", "Drama", "Family"],
      director: "Roger Allers, Rob Minkoff",
      studio: "Walt Disney Animation Studios",
      description: "A young lion discovers his place in the circle of life.",
      cast: [],
      poster: "",
    },
  ];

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
        ...this.animation,
      ];
    },
  };

  console.log("CINEMORA Universal Database Ready");

  console.log("Total content:", window.CINEMORA_CONTENT.getAll().length);
})();
