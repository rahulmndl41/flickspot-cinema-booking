require("dotenv").config();

const mongoose = require("mongoose");
const Movie = require("./models/Movie");

const movies = [{
        title: "Everest: The Other Side",
        genre: "Adventure / Documentary",
        language: "English, Nepali, Sherpa, Spanish, Gurung",
        duration: 115,
        releaseDate: "2026-12-11",
        description: "An intimate portrait of two mountaineers pursuing their dream of climbing and skiing Everest's challenging North Face.",
        status: "Now Showing",
        poster: "https://lumiere-a.akamaihd.net/v1/images/everestposter_b6bb4a6d.png?region=0%2C0%2C560%2C800",
        cover: "https://showghar.com/img/everest-the-other-side-banner-2g6zeksw.jpg",
    },
    {
        title: "Tunnel 26",
        genre: "Drama / Thriller",
        language: "Nepali",
        duration: 128,
        releaseDate: "2026-12-11",
        status: "Now Showing",
        poster: "https://showghar.com/img/tunnel-26-backdrop-f12ffaf1.jpg",
        cover: "https://showghar.com/img/tunnel-26-backdrop-f12ffaf1.jpg",
    },
    {
        title: "Maatrubhumi",
        genre: "Drama",
        status: "Now Showing",
        poster: "https://showghar.com/img/maatrubhumi-banner-srf31pgx.jpg",
        cover: "https://showghar.com/img/maatrubhumi-banner-srf31pgx.jpg",
    },
    {
        title: "Sindure Jatra",
        genre: "Drama",
        language: "Nepali",
        duration: 134,
        releaseDate: "2026-12-04",
        status: "Now Showing",
        poster: "https://showghar.com/img/sindure-jatra-banner-eq5jgdyq.jpg",
        cover: "https://showghar.com/img/sindure-jatra-banner-eq5jgdyq.jpg",
    },
    {
        title: "Eetha",
        genre: "Drama",
        language: "Hindi",
        duration: 172,
        releaseDate: "2026-12-04",
        status: "Now Showing",
        poster: "https://showghar.com/img/eetha-banner-x19g0jyx.jpg",
        cover: "https://showghar.com/img/eetha-banner-x19g0jyx.jpg",
    },
    {
        title: "36 Ko Aankada",
        genre: "Comedy / Drama",
        status: "Now Showing",
        poster: "https://showghar.com/img/36-ko-aankada-banner-pkvsk31e.webp",
        cover: "https://showghar.com/img/36-ko-aankada-banner-pkvsk31e.webp",
    },
    {
        title: "Yeh Prem Mol Liya",
        genre: "Romance",
        language: "Hindi",
        duration: 173,
        releaseDate: "2026-11-27",
        status: "Now Showing",
        poster: "https://showghar.com/img/yeh-prem-mol-liya-banner-eeh7xzeq.webp",
        cover: "https://showghar.com/img/yeh-prem-mol-liya-banner-eeh7xzeq.webp",
    },
    {
        title: "Godzilla Minus Zero",
        genre: "Action / Sci-Fi",
        status: "Now Showing",
        poster: "https://showghar.com/img/godzilla-minus-zero-banner-4kx1k7cb.jpg",
        cover: "https://showghar.com/img/godzilla-minus-zero-banner-4kx1k7cb.jpg",
    },
    {
        title: "Batulo Jun",
        genre: "Drama",
        status: "Now Showing",
        poster: "https://showghar.com/img/batulo-jun-banner-66hexnqc.jpg",
        cover: "https://showghar.com/img/batulo-jun-banner-66hexnqc.jpg",
    },
    {
        title: "Ramayana",
        genre: "Adventure / Fantasy",
        language: "Hindi, Telugu and other languages",
        duration: 195,
        releaseDate: "2026-11-05",
        status: "Now Showing",
        poster: "https://showghar.com/img/ramayana-banner-95ycxm8k.webp",
        cover: "https://showghar.com/img/ramayana-banner-95ycxm8k.webp",
    },
    {
        title: "Baa: Ek Yoddha",
        genre: "Drama",
        status: "Now Showing",
        poster: "https://showghar.com/img/baa-ek-yoddha-banner-9e0mwsvm.webp",
        cover: "https://showghar.com/img/baa-ek-yoddha-banner-9e0mwsvm.webp",
    },
    {
        title: "Dune: Part Three",
        genre: "Sci-Fi / Adventure",
        status: "Coming Soon",
        poster: "https://showghar.com/img/dune-part-three-banner-decxhbk9.jpg",
        cover: "https://showghar.com/img/dune-part-three-banner-decxhbk9.jpg",
    },
    {
        title: "Avengers: Doomsday",
        genre: "Action / Sci-Fi",
        language: "English, Hindi and other languages",
        duration: 155,
        releaseDate: "2026-12-18",
        status: "Coming Soon",
        poster: "https://showghar.com/img/avengers-doomsday-poster-0gdwjefv.jpg",
        cover: "https://showghar.com/img/avengers-doomsday-poster-0gdwjefv.jpg",
    },
];

const seedMovies = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected.");

        for (const movie of movies) {
            await Movie.findOneAndUpdate({ title: movie.title }, {
                $set: movie,
                $setOnInsert: {},
            }, {
                upsert: true,
                new: true,
                runValidators: true,
            });
        }

        console.log(`${movies.length} movies updated successfully.`);
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedMovies();