import express from "express";
import fs from "fs";

const router = express.Router();
const TMDB_KEY = process.env.TMDB_KEY;
const TMDB_URL = "https://api.themoviedb.org/3/movie/popular";

// Временное хранилище лайков
const DATA_FILE = "movies.json";

function readMovies() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function writeMovies(movies) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(movies, null, 2));
}

// Получение популярных фильмов
router.get("/popular", async (req, res) => {
    const limit = Number(req.query.limit) || 10;

    try {
        const response = await fetch(`${TMDB_URL}?api_key=${TMDB_KEY}`);
        const data = await response.json();

        if (!Array.isArray(data.results)) {
            return res.status(500).json({ error: "TMDB did not return movies", tmdb: data });
        }

        const movies = data.results.slice(0, limit).map(movie => ({
            tmdb_id: movie.id,
            title: movie.title,
            year: movie.release_date ? Number(movie.release_date.slice(0, 4)) : null,
            genre: movie.genre_ids,
            rating: movie.vote_average,
            image: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
            description: movie.overview
        }));

        res.json(movies);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch movies from TMDB" });
    }
});

// Лайк фильма
router.post("/like", (req, res) => {
    const { tmdbId } = req.body;
    if (!tmdbId) return res.status(400).json({ error: "tmdbId is required" });

    let movies = readMovies();
    const movie = movies.find(m => m.tmdb_id === Number(tmdbId));
    if (movie) {
        movie.likes = (movie.likes || 0) + 1;
    } else {
        movies.push({ tmdb_id: Number(tmdbId), likes: 1 });
    }

    writeMovies(movies);
    res.json({ success: true });
});

export default router;
