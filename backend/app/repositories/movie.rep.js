import { MovieModel} from "../models/movie.model.js";

export class MovieRepository {
    async testInsert() {
        return await MovieModel.create({
            title: "Super Slavik",
            year: 1989,
            genre: ["Comedy", "Action"],
            rating: 7,
            image: "https://example.com/slavik.jpg",
            description: "Super Slavik is a movie about a super slavik.",
            tmdb_id: 123456,
        });
    }
    async getAll() {
        return await MovieModel.findAll();
    }
}

const movieRepository = new MovieRepository();
// movieRepository.testInsert();

// console.log(movieRepository.testInsert());

console.log(await movieRepository.getAll());
