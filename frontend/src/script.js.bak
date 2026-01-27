const container = document.querySelector('.container');
const cardsBox = document.querySelector('.cards-box');

async function getMovies() {
    return (await fetch("http://localhost:3000/movies")).json();
}

async function init() {
    const movies = await getMovies();
    movies.forEach(renderCardsInBox);
}

init();

const renderCardsInBox = function (dataCard) {
    const card = document.createElement("div");
    card.id = dataCard.id;
    card.classList.add('card');
    card.innerHTML = `
        <span class="card-title">${dataCard.title}</span>
        <img src="${dataCard.image}" alt="">
        <div class="desc-card">
            <span class="card-year">${dataCard.year}</span>
            <span class="card-genre">${dataCard.genre.join(', ')}</span>
            <span class="card-description">${dataCard.description}</span>
        </div>
    `;
    cardsBox.appendChild(card);
}
