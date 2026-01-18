const mongoose = require('mongoose');

const characterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  actor: { type: String, required: true },
  role: String,
  biography: String,
  imageUrl: String,
  powers: [String],
  appearsIn: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Movie' }],
  slug: { type: String, required: true, unique: true }, // Keeping slug for URL routing
  stats: {
    strength: Number,
    agility: Number,
    intelligence: Number
  }
});

const Character3DSchema = new mongoose.Schema({
  characterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Character' },
  modelUrl: { type: String, required: true },
  thumbnail3D: String,
  animations: [String],
  optimizedForMobile: { type: Boolean, default: false },
  fileSize: Number,
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = {
  Character: mongoose.model('Character', characterSchema),
  Character3D: mongoose.model('Character3D', Character3DSchema),
};
