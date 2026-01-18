const express = require('express');
const router = express.Router();
const { Character, Character3D } = require('../models/Character');

// GET all characters
router.get('/', async (req, res) => {
    try {
        const characters = await Character.find();
        res.json(characters);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET character by slug
router.get('/:slug', async (req, res) => {
    try {
        const character = await Character.findOne({ slug: req.params.slug });
        if (!character) return res.status(404).json({ message: 'Character not found' });
        res.json(character);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET 3D model data for a character
router.get('/:id/3d-model', async (req, res) => {
    try {
        const model = await Character3D.findOne({ characterId: req.params.id });
        if (!model) return res.status(404).json({ message: '3D Model not found' });
        res.json(model);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
