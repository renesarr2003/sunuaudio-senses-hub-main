# 📚 Guide de Consommation des APIs - SunuAudio

## 🏗️ **Architecture API**

### **Base URL**
```
http://localhost:8000/api/
```

### **Ports de Configuration**
- **Backend Django :** `8000`
- **Frontend Vite :** `8080`
- **CORS autorisé :** `3000`, `8080`, `8081`

---

## 🔐 **Authentification JWT**

### **1. Connexion (Login)**
```http
POST /api/token/
Content-Type: application/json

{
  "email": "renemalleysarr@gmail.com",
  "password": "password123"
}
```

**Réponse :**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "1",
    "email": "renemalleysarr@gmail.com",
    "fullName": "renemalleysarr",
    "phone": "",
    "role": "user"
  }
}
```

### **2. Inscription (Register)**
```http
POST /api/users/register/
Content-Type: application/json

{
  "email": "nouveau@example.com",
  "password": "motdepasse123",
  "fullName": "Nom Complet",
  "phone": "+221 77 123 45 67"
}
```

### **3. Rafraîchir Token**
```http
POST /api/token/refresh/
Content-Type: application/json

{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

### **4. Déconnexion (Logout)**
```http
POST /api/token/logout/
Authorization: Bearer <access_token>
```

---

## 👥 **Gestion des Utilisateurs**

### **1. Lister les Utilisateurs**
```http
GET /api/users/
Authorization: Bearer <access_token>
```

### **2. Obtenir un Utilisateur**
```http
GET /api/users/{id}/
Authorization: Bearer <access_token>
```

### **3. Mettre à Jour un Utilisateur**
```http
PUT /api/users/{id}/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "email": "nouveau@email.com",
  "username": "nouveau_username",
  "role": "artist"
}
```

### **4. Supprimer un Utilisateur**
```http
DELETE /api/users/{id}/
Authorization: Bearer <access_token>
```

---

## 🎵 **Gestion des Audios**

### **1. Lister les Audios**
```http
GET /api/audio/
Authorization: Bearer <access_token>
```

### **2. Obtenir un Audio**
```http
GET /api/audio/{id}/
Authorization: Bearer <access_token>
```

### **3. Créer un Audio**
```http
POST /api/audio/
Authorization: Bearer <access_token>
Content-Type: multipart/form-data

{
  "title": "Titre de l'audio",
  "description": "Description de l'audio",
  "genre": "Hip-Hop",
  "is_premium": false,
  "price": 0.00,
  "audio_file": <fichier_audio>
}
```

### **4. Mettre à Jour un Audio**
```http
PUT /api/audio/{id}/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "title": "Nouveau titre",
  "description": "Nouvelle description"
}
```

### **5. Supprimer un Audio**
```http
DELETE /api/audio/{id}/
Authorization: Bearer <access_token>
```

---

## 💳 **Gestion des Paiements**

### **1. Lister les Paiements**
```http
GET /api/payments/
Authorization: Bearer <access_token>
```

### **2. Créer un Paiement**
```http
POST /api/payments/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "audio_track": 1,
  "amount": 9.99,
  "payment_method": "card",
  "status": "pending"
}
```

### **3. Mettre à Jour le Statut**
```http
PATCH /api/payments/{id}/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "status": "completed"
}
```

---

## 📋 **Gestion des Playlists**

### **1. Lister les Playlists**
```http
GET /api/playlists/
Authorization: Bearer <access_token>
```

### **2. Créer une Playlist**
```http
POST /api/playlists/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Ma Playlist",
  "description": "Description de la playlist",
  "is_public": true
}
```

### **3. Ajouter un Audio à une Playlist**
```http
POST /api/playlists/{id}/add_audio/
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "audio_id": 1
}
```

---

## 🎤 **Gestion des Artistes**

### **1. Lister les Artistes**
```http
GET /api/artists/
Authorization: Bearer <access_token>
```

### **2. Obtenir un Artiste**
```http
GET /api/artists/{id}/
Authorization: Bearer <access_token>
```

---

## 📊 **Analytics**

### **1. Statistiques Utilisateur**
```http
GET /api/analytics/user-stats/
Authorization: Bearer <access_token>
```

### **2. Statistiques Audio**
```http
GET /api/analytics/audio-stats/
Authorization: Bearer <access_token>
```

---

## 🔧 **Configuration Frontend**

### **Configuration dans `authService.ts`**
```typescript
class AuthService {
  private baseURL = 'http://localhost:8000/api';
  
  // Méthodes d'authentification
  async login(credentials: LoginCredentials): Promise<AuthResponse>
  async register(userData: RegisterData): Promise<AuthResponse>
  async logout(): Promise<void>
  async refreshToken(): Promise<AuthResponse>
}
```

### **Exemple d'utilisation dans React**
```typescript
import { useAuth } from '../contexts/AuthContext';

const MyComponent = () => {
  const { login, user, isAuthenticated } = useAuth();

  const handleLogin = async () => {
    const success = await login('email@example.com', 'password');
    if (success) {
      console.log('Connexion réussie!');
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <p>Bienvenue, {user?.fullName}!</p>
      ) : (
        <button onClick={handleLogin}>Se connecter</button>
      )}
    </div>
  );
};
```

---

## 🚨 **Codes d'Erreur**

| Code | Description |
|------|-------------|
| `200` | Succès |
| `201` | Créé avec succès |
| `400` | Requête invalide |
| `401` | Non authentifié |
| `403` | Non autorisé |
| `404` | Ressource non trouvée |
| `500` | Erreur serveur |

---

## 📝 **Exemples d'Utilisation**

### **Exemple avec fetch()**
```javascript
// Connexion
const login = async (email, password) => {
  const response = await fetch('http://localhost:8000/api/token/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  
  if (response.ok) {
    const data = await response.json();
    localStorage.setItem('access_token', data.access);
    return data;
  }
  throw new Error('Échec de connexion');
};

// Requête authentifiée
const getAudios = async () => {
  const token = localStorage.getItem('access_token');
  const response = await fetch('http://localhost:8000/api/audio/', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return response.json();
};
```

### **Exemple avec axios**
```javascript
import axios from 'axios';

// Configuration de base
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Intercepteur pour ajouter le token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Utilisation
const login = async (email, password) => {
  const response = await api.post('/token/', { email, password });
  localStorage.setItem('access_token', response.data.access);
  return response.data;
};

const getAudios = async () => {
  const response = await api.get('/audio/');
  return response.data;
};
```

---

## 🔒 **Sécurité**

### **Headers Requis**
```javascript
{
  'Content-Type': 'application/json',
  'Authorization': 'Bearer <access_token>'
}
```

### **Gestion des Tokens**
- **Access Token :** 8 heures
- **Refresh Token :** 7 jours
- **Stockage :** localStorage
- **Rotation :** Automatique

---

## 📚 **Documentation Swagger**

Accédez à la documentation interactive :
```
http://localhost:8000/api/docs/
```

---

## 🚀 **Démarrage Rapide**

### **1. Démarrer le Backend**
```bash
cd sunuaudio-senses-hub-main/Backend_audio/sunuaudio_backend
python manage.py runserver 8000
```

### **2. Démarrer le Frontend**
```bash
cd sunuaudio-senses-hub-main
npm run dev
```

### **3. Tester l'API**
```bash
curl -X POST http://localhost:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{"email":"renemalleysarr@gmail.com","password":"password123"}'
```

---

## 📞 **Support**

Pour toute question sur l'utilisation des APIs :
- **Email :** support@sunuaudio.com
- **Documentation :** http://localhost:8000/api/docs/
- **GitHub :** [Repository SunuAudio](https://github.com/sunuaudio) 