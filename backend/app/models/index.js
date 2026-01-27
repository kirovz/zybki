const User = require('./user.model');
const Movie = require('./movie.model');
const Like = require('./like.model');
const Watched = require('./watched.model');
const Planned = require('./planned.model');
const UserRating = require('./userRating.model');

// ассоциации
User.hasMany(Like);
Like.belongsTo(User);

Movie.hasMany(Like);
Like.belongsTo(Movie);

// и так далее...

module.exports = {
    User,
    Movie,
    Like,
    Watched,
    Planned,
    UserRating,
};
