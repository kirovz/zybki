import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = "movies.json";

function readMoves() {
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeMoves(moves) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(moves));
}

app.get("/movies", (req, res) => {
    let movies = readMoves();
    const {genre, rating, year} = req.query;

    if (genre) {
        movies = movies.filter(m => m.genre.includes(genre));
    }
    if (rating) {
        movies = movies.filter(m => m.rating >= Number(rating));
    }
    if (year) {
        movies = movies.filter(m => m.year == Number(year));
    }

    res.json(movies);
});

app.post("/movies", (req, res) => {
    const movies = readMoves();
    const newMovie = {...req.body, id: Date.now()};
    movies.push(newMovie);
    writeMoves(movies);
    res.status(201).json(newMovie);
});

app.get('/api/movies', async (req, res) => {
    const url = 'https://api.themoviedb.org/3/movie/popular';

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${process.env.TMDB_KEY}`,
            'Content-Type': 'application/json'
        }
    });

    const data = await response.json();

    const movies = data.results.slice(0, 10);

    res.json(movies);
});


app.patch("/movies/:id/rating", (req, res) => {
    const movies = readMovies();
    const movie = movies.find(m => m.id == req.params.id);
    if (!movie) return res.status(404).json({error: "Movie not found"});

    movie.rating = req.body.rating;
    writeMovies(movies);
    res.json(movie);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));