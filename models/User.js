const mongoose = require('mongoose');

// Définir le schéma d'un utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true,
    minlength: [2, 'Le nom doit contenir au moins 2 caractères'],
    maxlength: [50, 'Le nom ne peut pas dépasser 50 caractères']
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez entrer un email valide']
  },
  age: {
    type: Number,
    min: [0, 'L\'âge ne peut pas être négatif'],
    max: [120, 'L\'âge ne peut pas dépasser 120 ans']
  }
}, {
  timestamps: true // Ajoute automatiquement createdAt et updatedAt
});

// Exporter le modèle
module.exports = mongoose.model('User', userSchema);
