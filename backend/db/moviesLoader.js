import {pool} from "./db.js";

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

export async function loadMoviesFromApi() {
    const response = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=ru-RU&page=1",
        {
            headers: {
                Authorization: `Bearer ${process.env.TMDB_KEY}`,
            },
        }
    );

    const data = await response.json();
    const movies = data.results;

    for (const movie of movies) {
        const query = `
            INSERT INTO movies
                (title, year, genre, rating, image, description, tmdb_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (tmdb_id) DO NOTHING
        `;

        const values = [
            movie.title,
            movie.release_date
                ? Number(movie.release_date.slice(0, 4))
                : null,
            movie.genre_ids.map(id => GENRES[id]).filter(Boolean),
            movie.vote_average
                ? Number(movie.vote_average.toFixed(1))
                : null,
            movie.poster_path
                ? TMDB_IMAGE_BASE + movie.poster_path
                : null,
            movie.overview,
            movie.id,
        ];

        await pool.query(query, values);
    }
}
