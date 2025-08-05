// Import des modules
require('dotenv').config({ path: './config/.env' });
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

// Configuration des variables d'environnement
dotenv.config({ path: './config/.env' });

// Initialisation de l'application
const app = express();
app.use(express.json()); // Pour lire le body en JSON

// Middleware pour gérer les erreurs CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Connexion à la base de données MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/rest-api-checkpoint', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connecté à MongoDB'))
.catch((err) => console.error('❌ Erreur de connexion MongoDB :', err));

// Middleware de validation pour les données utilisateur
const validateUserData = (req, res, next) => {
  const { name, email, age } = req.body;
  
  if (!name || name.trim().length < 2) {
    return res.status(400).json({ message: 'Le nom est requis et doit contenir au moins 2 caractères' });
  }
  
  if (!email || !email.match(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/)) {
    return res.status(400).json({ message: 'Veuillez entrer un email valide' });
  }
  
  if (age !== undefined && (age < 0 || age > 120)) {
    return res.status(400).json({ message: 'L\'âge doit être entre 0 et 120 ans' });
  }
  
  next();
};

// ROUTES

// GET : retourner tous les utilisateurs
app.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error('Erreur lors de la récupération des utilisateurs:', err);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// GET : récupérer un utilisateur par ID
app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    res.json(user);
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ message: 'ID utilisateur invalide' });
    }
    console.error('Erreur lors de la récupération de l\'utilisateur:', err);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// POST : ajouter un utilisateur
app.post('/users', validateUserData, async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const newUser = new User({ name, email, age });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Cet email existe déjà' });
    }
    console.error('Erreur lors de la création de l\'utilisateur:', err);
    res.status(400).json({ message: err.message });
  }
});

// PUT : modifier un utilisateur par ID
app.put('/users/:id', validateUserData, async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, age },
      { new: true, runValidators: true }
    );
    
    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    res.json(updatedUser);
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ message: 'ID utilisateur invalide' });
    }
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Cet email existe déjà' });
    }
    console.error('Erreur lors de la modification de l\'utilisateur:', err);
    res.status(400).json({ message: err.message });
  }
});

// DELETE : supprimer un utilisateur par ID
app.delete('/users/:id', async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    
    if (!deletedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }
    
    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ message: 'ID utilisateur invalide' });
    }
    console.error('Erreur lors de la suppression de l\'utilisateur:', err);
    res.status(500).json({ message: 'Erreur interne du serveur' });
  }
});

// Route de test pour vérifier que l'API fonctionne
app.get('/', (req, res) => {
  res.json({ 
    message: 'API REST fonctionnelle',
    endpoints: {
      'GET /users': 'Récupérer tous les utilisateurs',
      'GET /users/:id': 'Récupérer un utilisateur par ID',
      'POST /users': 'Créer un nouvel utilisateur',
      'PUT /users/:id': 'Modifier un utilisateur',
      'DELETE /users/:id': 'Supprimer un utilisateur'
    }
  });
});

// Middleware de gestion des erreurs 404 - doit être placé après toutes les routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur démarré sur le port ${PORT}`));
