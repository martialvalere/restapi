# API REST - Checkpoint

Une API REST complète construite avec Express.js et MongoDB pour la gestion d'utilisateurs.

## 🚀 Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd rest-api-checkpoint
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'environnement**
Créer un fichier `.env` dans le dossier `config/` avec le contenu suivant :
```env
MONGO_URI=mongodb://localhost:27017/rest-api-checkpoint
PORT=5000
NODE_ENV=development
```

4. **Démarrer MongoDB**
Assurez-vous que MongoDB est installé et en cours d'exécution sur votre machine.

5. **Lancer le serveur**
```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le serveur sera accessible sur `http://localhost:5000`

## 📚 Endpoints de l'API

### Base URL
```
http://localhost:5000
```

### Endpoints disponibles

#### 1. **GET /** - Informations de l'API
- **URL**: `/`
- **Méthode**: `GET`
- **Description**: Retourne les informations de l'API et la liste des endpoints disponibles

#### 2. **GET /users** - Récupérer tous les utilisateurs
- **URL**: `/users`
- **Méthode**: `GET`
- **Description**: Retourne la liste de tous les utilisateurs triés par date de création
- **Réponse**: Array d'objets utilisateur

#### 3. **GET /users/:id** - Récupérer un utilisateur par ID
- **URL**: `/users/:id`
- **Méthode**: `GET`
- **Description**: Retourne un utilisateur spécifique par son ID
- **Paramètres**: `id` (ObjectId MongoDB)
- **Réponse**: Objet utilisateur ou 404 si non trouvé

#### 4. **POST /users** - Créer un nouvel utilisateur
- **URL**: `/users`
- **Méthode**: `POST`
- **Description**: Crée un nouvel utilisateur
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```
- **Validation**:
  - `name`: Requis, minimum 2 caractères
  - `email`: Requis, format email valide, unique
  - `age`: Optionnel, entre 0 et 120 ans

#### 5. **PUT /users/:id** - Modifier un utilisateur
- **URL**: `/users/:id`
- **Méthode**: `PUT`
- **Description**: Modifie un utilisateur existant
- **Paramètres**: `id` (ObjectId MongoDB)
- **Body**: Même format que POST
- **Réponse**: Utilisateur modifié ou 404 si non trouvé

#### 6. **DELETE /users/:id** - Supprimer un utilisateur
- **URL**: `/users/:id`
- **Méthode**: `DELETE`
- **Description**: Supprime un utilisateur par son ID
- **Paramètres**: `id` (ObjectId MongoDB)
- **Réponse**: Message de confirmation ou 404 si non trouvé

## 🛠️ Structure du projet

```
rest-api-checkpoint/
├── config/
│   └── .env                 # Variables d'environnement
├── models/
│   └── User.js             # Modèle Mongoose pour les utilisateurs
├── server.js               # Serveur Express principal
├── package.json            # Dépendances et scripts
└── README.md              # Documentation
```

## 🔧 Fonctionnalités

- ✅ **CRUD complet** pour les utilisateurs
- ✅ **Validation des données** côté serveur
- ✅ **Gestion d'erreurs** robuste
- ✅ **Support CORS** pour les requêtes cross-origin
- ✅ **Base de données MongoDB** avec Mongoose
- ✅ **Variables d'environnement** pour la configuration
- ✅ **Logs détaillés** pour le debugging
- ✅ **Tri automatique** des utilisateurs par date de création

## 🚨 Gestion d'erreurs

L'API retourne des codes de statut HTTP appropriés :

- `200` - Succès
- `201` - Création réussie
- `400` - Données invalides
- `404` - Ressource non trouvée
- `500` - Erreur interne du serveur

## 📝 Exemples d'utilisation

### Créer un utilisateur
```bash
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Martin",
    "email": "alice@example.com",
    "age": 28
  }'
```

### Récupérer tous les utilisateurs
```bash
curl http://localhost:5000/users
```

### Modifier un utilisateur
```bash
curl -X PUT http://localhost:5000/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Martin",
    "email": "alice.martin@example.com",
    "age": 29
  }'
```

### Supprimer un utilisateur
```bash
curl -X DELETE http://localhost:5000/users/USER_ID
```

## 🔍 Tests

Pour tester l'API, vous pouvez utiliser :
- **Postman** ou **Insomnia** pour les tests manuels
- **curl** pour les tests en ligne de commande
- **Thunder Client** (extension VS Code)

## 📦 Dépendances

- **express**: Framework web
- **mongoose**: ODM pour MongoDB
- **dotenv**: Gestion des variables d'environnement
- **nodemon**: Redémarrage automatique en développement 