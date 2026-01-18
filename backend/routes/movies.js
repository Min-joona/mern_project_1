const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

// Get Avengers: Doomsday details (using slug or specific id)
router.get('/doomsday', async (req, res) => {
    try {
        const movie = await Movie.findOne({ slug: 'avengers-doomsday' });
        if (!movie) return res.status(404).json({ message: 'Movie not found' });
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Search movies
router.get('/search', async (req, res) => {
    const { q } = req.query;
    try {
        const movies = await Movie.find({
            title: { $regex: q, $options: 'i' }
        }).limit(10);
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
