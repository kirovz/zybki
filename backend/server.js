import "dotenv/config";
import express from "express";
import cors from "cors";
import moviesRouter from "./routes/movies.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Routs
app.use("/api/movies", moviesRouter);

app.get("/api/local-movies", (req, res) => {
    res.json(readMovies());
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
