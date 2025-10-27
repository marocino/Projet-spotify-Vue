# 🎵 SoundWeb - Plateforme de Streaming Musical

Plateforme de streaming musical moderne intégrant Spotify Web Playback SDK, construite avec **Vue.js 3**, **Vite**, **Pinia** et **Tailwind CSS**.

---

## ✨ Fonctionnalités

- ✅ **Authentification JWT** - Connexion et inscription sécurisées
- ✅ **Intégration Spotify** - OAuth 2.0 et Web Playback SDK
- ✅ **Recherche musicale** - Recherche de pistes Spotify en temps réel
- ✅ **Lecteur intégré** - Contrôle de lecture/pause des musiques Spotify
- ✅ **Bibliothèque locale** - Accès aux musiques hébergées sur le backend
- ✅ **Interface responsive** - Compatible mobile, tablette et desktop

---

## 🛠️ Technologies

| Technologie | Version | Description |
|------------|---------|-------------|
| **Vue.js** | ^3.4.21 | Framework JavaScript progressif |
| **Vite** | ^5.1.6 | Build tool ultra-rapide |
| **Pinia** | ^2.1.7 | State management |
| **Vue Router** | ^4.3.0 | Routing officiel Vue.js |
| **Axios** | ^1.7.9 | Client HTTP |
| **Tailwind CSS** | ^3.4.17 | Framework CSS utilitaire |
| **GSAP** | ^3.12.5 | Animations |

---

## 📦 Prérequis

- **Node.js** >= 16.x ([Télécharger](https://nodejs.org/))
- **npm** >= 8.x
- **Backend PHP** sur `http://localhost:8000`
- **Compte Spotify Premium** pour le Web Playback SDK

---

## 🚀 Installation

### 1. Installer les dépendances

```bash
cd SoundWeb-Vue3/frontend-user
npm install
```

### 2. Configurer les variables d'environnement

Éditez le fichier `.env` :

```env
# API Backend URL
VITE_API_BASE_URL=http://localhost:8000

# Spotify Configuration
VITE_SPOTIFY_CLIENT_ID=votre_client_id_spotify
VITE_SPOTIFY_REDIRECT_URI=http://localhost:3000/app
```

### 3. Obtenir les credentials Spotify

1. Allez sur [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Créez une nouvelle application
3. Copiez le **Client ID**
4. Ajoutez `http://localhost:3000/app` dans les **Redirect URIs**
5. Collez le Client ID dans `.env`

---

## 🏃 Démarrage

### 1. Démarrer le backend

```bash
cd ../../../SoundWeb/backend
php -S localhost:8000 -t public
```

### 2. Démarrer le frontend

```bash
cd ../../SoundWeb-Vue3/frontend-user
npm run dev
```

### 3. Accéder à l'application

Ouvrez votre navigateur sur **http://localhost:3000**

---

## 📁 Structure

```
frontend-user/
├── src/
│   ├── components/        # Composants réutilisables
│   │   ├── common/        # Composants communs
│   │   └── spotify/       # Composants Spotify
│   ├── composables/       # Logique réutilisable
│   ├── router/            # Configuration Vue Router
│   ├── services/          # Services API
│   ├── stores/            # Stores Pinia
│   ├── styles/            # Styles CSS
│   ├── views/             # Pages
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 📜 Scripts

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview
```

---

## 🔌 API Backend

### Endpoints publics

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/register` | Inscription utilisateur |
| POST | `/api/login` | Connexion utilisateur |

### Endpoints protégés (JWT)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/getAllMusics` | Récupère toutes les musiques |

**Headers requis** :
```
Authorization: Bearer <token_jwt>
```

---

## 🎵 Spotify OAuth

### Flux d'authentification

1. Connexion utilisateur → Backend retourne `spotifyAuthUrl`
2. Redirection Spotify → L'utilisateur autorise l'application
3. Callback → Spotify redirige vers `/app#access_token=...`
4. Token récupéré → Stocké et utilisé pour le SDK
5. Player initialisé → Prêt à l'emploi

### Permissions requises

```javascript
- streaming
- user-read-email
- user-read-private
- user-modify-playback-state
```

---

## 🚢 Déploiement

### Build de production

```bash
npm run build
```

Le dossier `dist/` contient les fichiers optimisés.

### Variables d'environnement en production

Configurez sur votre plateforme de déploiement :

- `VITE_API_BASE_URL` - URL du backend
- `VITE_SPOTIFY_CLIENT_ID` - Client ID Spotify
- `VITE_SPOTIFY_REDIRECT_URI` - URL de callback

---

## 🐛 Dépannage

### Le lecteur Spotify ne s'initialise pas

- Vérifiez que vous avez un compte **Spotify Premium**
- Vérifiez le **Spotify SDK** dans `index.html`
- Vérifiez la console pour les erreurs

### Erreur CORS

- Vérifiez que le backend PHP a configuré les headers CORS
- Vérifiez que `VITE_API_BASE_URL` correspond au backend

### Les styles Tailwind ne fonctionnent pas

- Vérifiez que vous utilisez le **préfixe `tw-`**
- Relancez le serveur : `npm run dev`

---

## 📝 Notes

- Utilise la **Composition API** avec `<script setup>`
- Toutes les classes Tailwind ont le **préfixe `tw-`**
- Routes protégées par des **gardes de navigation**
- Token JWT stocké dans `localStorage`

---

## 📄 Licence

MIT

---

**Bon développement ! 🚀🎵**
