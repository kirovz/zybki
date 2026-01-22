const cardsBox = document.querySelector('.cards-box');

async function loadMovies() {
    const response = await fetch("http://localhost:3000/api/movies/popular?limit=10");
    const movies = await response.json();
    renderMovies(movies);
}

function renderMovies(movies) {
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.classList.add('card');

        const img = document.createElement('img');
        img.src = movie.image;
        img.alt = movie.title;
        card.appendChild(img);

        const title = document.createElement('h3');
        title.textContent = `${movie.title} (${movie.year ?? "—"})`;
        card.appendChild(title);

        const rating = document.createElement('p');
        rating.textContent = `${movie.rating ?? "—"}`;
        card.appendChild(rating);

        const description = document.createElement('p');
        description.textContent = `${movie.description?.slice(0, 100) +"..." ?? ""}`;
        card.appendChild(description);

        const button = document.createElement('button');
        button.textContent = "Лайк";
        button.dataset.id = movie.tmdb_id;
        card.appendChild(button);

        cardsBox.appendChild(card);
    });
}

document.addEventListener("click", async e => {
    if (!e.target.dataset.id) return;

    await fetch("http://localhost:3000/api/movies/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tmdbId: e.target.dataset.id })
    });
});

loadMovies();
