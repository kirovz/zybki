import "dotenv/config";
import express from "express";
import fs from "fs";
import cors from "cors";
import moviesRouter from "./routes/movies.js";
import { pool } from "./db/db.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Роуты
app.use("/api/movies", moviesRouter);

// MOCK STORAGE (лайки и локальные фильмы)
const DATA_FILE = "movies.json";

function readMovies() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

function writeMovies(movies) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(movies, null, 2));
}

app.get("/api/local-movies", (req, res) => {
    res.json(readMovies());
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
