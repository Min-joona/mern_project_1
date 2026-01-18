const mongoose = require('mongoose');
const { Character, Character3D } = require('./models/Character');
const Movie = require('./models/Movie');
require('dotenv').config();

const moviesData = [
    {
        title: 'Avengers: Doomsday',
        slug: 'avengers-doomsday',
        synopsis: 'The Avengers face their greatest threat yet as Victor von Doom emerges from the multiverse.',
        releaseDate: new Date('2026-05-01'),
        director: 'Anthony and Joe Russo',
        boxOffice: {
            worldwide: 2500000000,
            domestic: 850000000,
            international: 1650000000,
            lastUpdated: new Date()
        },
        rating: { score: 9.2, votes: 1500000 },
        trailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
        imaxLocations: [
            { lat: 34.0522, lng: -118.2437, theater: 'TCL Chinese Theatre' },
            { lat: 40.7128, lng: -74.0060, theater: 'AMC Lincoln Square' }
        ]
    }
];

const charactersData = [
    {
        name: 'Robert Downey Jr.',
        actor: 'Robert Downey Jr.',
        role: 'Doctor Doom',
        biography: 'A brilliant scientist and sorcerer who seeks to bring order to the multiverse through any means necessary.',
        imageUrl: '/characters/rdj.jpg',
        powers: ['Advanced Tech', 'Sorcery', 'Genius Intelligence'],
        slug: 'robert-downey-jr',
        stats: { strength: 85, agility: 70, intelligence: 100 }
    },
    {
        name: 'Chris Evans',
        actor: 'Chris Evans',
        role: 'Captain America',
        biography: 'The moral compass of the Avengers, Steve Rogers returns to lead the fight against Doom.',
        imageUrl: '/characters/evans.jpg',
        powers: ['Super Strength', 'Shield Mastery', 'Tactical Genius'],
        slug: 'chris-evans',
        stats: { strength: 90, agility: 80, intelligence: 85 }
    },
    {
        name: 'Scarlett Johansson',
        actor: 'Scarlett Johansson',
        role: 'Black Widow',
        biography: 'The world\'s greatest spy, Natasha Romanoff uses her skills to infiltrate Doom\'s inner circle.',
        imageUrl: '/characters/scarlett.jpg',
        powers: ['Espionage', 'Martial Arts', 'Gadgetry'],
        slug: 'scarlett-johansson',
        stats: { strength: 70, agility: 95, intelligence: 90 }
    },
    {
        name: 'Chris Hemsworth',
        actor: 'Chris Hemsworth',
        role: 'Thor',
        biography: 'The God of Thunder, Thor brings the might of Asgard to the battle against the Latverian monarch.',
        imageUrl: '/characters/hemsworth.jpg',
        powers: ['Lightning', 'Super Strength', 'Immortality'],
        slug: 'chris-hemsworth',
        stats: { strength: 100, agility: 75, intelligence: 80 }
    },
    {
        name: 'Anthony Mackie',
        actor: 'Anthony Mackie',
        role: 'Captain America (Sam Wilson)',
        biography: 'Carrying the shield with pride, Sam Wilson leads a new generation of heroes.',
        imageUrl: '/characters/mackie.jpg',
        powers: ['Flight', 'Vibranium Wings', 'Combat Proficiency'],
        slug: 'anthony-mackie',
        stats: { strength: 75, agility: 95, intelligence: 85 }
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/avengers_doomsday');

        await Movie.deleteMany({});
        await Character.deleteMany({});
        await Character3D.deleteMany({});

        const createdMovies = await Movie.insertMany(moviesData);
        console.log('Movies Seeded!');

        const charactersWithMovieRefs = charactersData.map(char => ({
            ...char,
            appearsIn: [createdMovies[0]._id]
        }));

        const createdCharacters = await Character.insertMany(charactersWithMovieRefs);
        console.log('Characters Seeded!');

        const models3D = createdCharacters.map(char => ({
            characterId: char._id,
            modelUrl: char.slug === 'robert-downey-jr' ? '/models/ironman.glb' : '/models/placeholder.glb',
            animations: ['idle', 'action'],
            thumbnail3D: '/thumbnails/char.png'
        }));

        await Character3D.insertMany(models3D);
        console.log('3D Models Seeded!');

        console.log('Database Seeding Complete!');
        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedDB();
