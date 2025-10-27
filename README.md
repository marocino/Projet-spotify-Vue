# 🎵 SoundWeb - Plateforme de Streaming Musical

Application web complète de streaming musical avec intégration Spotify, construite avec **Vue.js 3** pour le frontend et **PHP** pour le backend.

---

## 📁 Structure du projet

```
Projet-spotify-main/
├── SoundWeb/
│   └── backend/              # API REST PHP
├── SoundWeb-Vue3/
│   └── frontend-user/        # Application Vue.js 3
└── SoundWebPlain.sql         # Schéma de base de données
```

---

## 🚀 Démarrage rapide

### Prérequis

- **Node.js** >= 16.x
- **PHP** >= 8.x
- **PostgreSQL** ou **MySQL**
- **Compte Spotify Premium**

### 1. Configuration de la base de données

```bash
# Importer le schéma SQL
psql -U username -d database_name -f SoundWebPlain.sql
```

### 2. Configuration du backend

```bash
cd SoundWeb/backend

# Configurer les variables d'environnement
cp .env.example .env
# Éditez .env avec vos credentials de base de données

# Installer les dépendances
composer install

# Démarrer le serveur
php -S localhost:8000 -t public
```

Le backend sera disponible sur **http://localhost:8000**

### 3. Configuration du frontend

```bash
cd SoundWeb-Vue3/frontend-user

# Installer les dépendances
npm install

# Configurer Spotify
# Éditez le fichier .env et ajoutez votre SPOTIFY_CLIENT_ID

# Démarrer le serveur de développement
npm run dev
```

Le frontend sera disponible sur **http://localhost:3000**

---

## ✨ Fonctionnalités

### Utilisateur
- ✅ Authentification JWT (inscription/connexion)
- ✅ Intégration Spotify OAuth 2.0
- ✅ Lecteur Spotify Web Playback SDK
- ✅ Recherche de musiques en temps réel
- ✅ Contrôle de lecture (play/pause)
- ✅ Bibliothèque de musiques locales
- ✅ Interface responsive

### Backend
- ✅ API REST sécurisée avec JWT
- ✅ Gestion des utilisateurs
- ✅ Gestion du catalogue de musiques
- ✅ Validation des données
- ✅ Middleware d'authentification

---

## 🛠️ Technologies

### Frontend
- **Vue.js 3** - Framework JavaScript
- **Vite** - Build tool
- **Pinia** - State management
- **Vue Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Spotify Web Playback SDK**

### Backend
- **PHP 8+** - Langage serveur
- **JWT** - Authentification
- **PostgreSQL/MySQL** - Base de données
- **Composer** - Gestionnaire de dépendances

---

## 📚 Documentation

- [Frontend - Guide complet](./SoundWeb-Vue3/frontend-user/README.md)
- [Backend - Documentation API](./SoundWeb/backend/README.md)

---

## 🔐 Configuration Spotify

1. Créez une application sur [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Copiez le **Client ID**
3. Ajoutez `http://localhost:3000/app` dans les **Redirect URIs**
4. Configurez le Client ID dans `SoundWeb-Vue3/frontend-user/.env`

---

## 📄 Licence

MIT

---

## 👨‍💻 Support

Pour toute question ou problème, consultez la documentation dans chaque dossier du projet.

---

**Développé avec ❤️ et Vue.js 3**
