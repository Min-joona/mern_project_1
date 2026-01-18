const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    synopsis: String,
    releaseDate: Date,
    director: String,
    boxOffice: {
        worldwide: Number,
        domestic: Number,
        international: Number,
        lastUpdated: Date
    },
    rating: { score: Number, votes: Number },
    trailerUrl: String,
    imaxLocations: [{ lat: Number, lng: Number, theater: String }]
});

module.exports = mongoose.model('Movie', movieSchema);
