# 🎵 Guide de Dépannage - Publication de Contenu Artiste

## 🔍 Problèmes Courants et Solutions

### 1. **Le bouton "Publier" ne fonctionne pas**

#### Symptômes :
- Le bouton ne répond pas au clic
- Pas de message d'erreur visible
- Le formulaire ne se soumet pas

#### Solutions :
1. **Vérifier la console du navigateur** (F12)
   - Chercher les erreurs JavaScript
   - Vérifier les erreurs réseau

2. **Vérifier l'authentification**
   ```bash
   # Tester la connexion
   curl -X POST http://localhost:8000/api/auth/login/ \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"password"}'
   ```

3. **Vérifier les permissions**
   - L'utilisateur doit avoir le rôle 'artist'
   - Le token JWT doit être valide

### 2. **Erreur "Fichier requis"**

#### Symptômes :
- Message d'erreur indiquant qu'un fichier est requis
- Upload échoue même avec un fichier sélectionné

#### Solutions :
1. **Vérifier le type de fichier**
   - Audio : MP3, WAV, FLAC, AAC
   - Vidéo : MP4, AVI, MOV, WebM

2. **Vérifier la taille du fichier**
   - Limite : 100MB par fichier
   - Compresser si nécessaire

3. **Vérifier le nom du fichier**
   - Éviter les caractères spéciaux
   - Utiliser des noms simples

### 3. **Erreur "Non autorisé" (401/403)**

#### Symptômes :
- Erreur 401 Unauthorized
- Erreur 403 Forbidden
- Message "Accès refusé"

#### Solutions :
1. **Vérifier la connexion**
   ```javascript
   // Dans la console du navigateur
   console.log(localStorage.getItem('access_token'));
   ```

2. **Se reconnecter**
   - Aller sur la page de connexion
   - Se reconnecter avec les bonnes identifiants

3. **Vérifier le rôle utilisateur**
   - L'utilisateur doit être un artiste
   - Vérifier dans les paramètres du compte

### 4. **Erreur "Serveur non accessible"**

#### Symptômes :
- Erreur de connexion réseau
- Timeout des requêtes
- Page ne se charge pas

#### Solutions :
1. **Démarrer le serveur backend**
   ```bash
   cd Backend_audio/sunuaudio_backend
   python manage.py runserver 8000
   ```

2. **Vérifier le port**
   - Le backend doit tourner sur le port 8000
   - Vérifier qu'aucun autre service n'utilise ce port

3. **Vérifier les CORS**
   - Le frontend doit être autorisé à accéder au backend
   - Vérifier les paramètres CORS dans settings.py

### 5. **Erreur "Validation échouée"**

#### Symptômes :
- Erreur 400 Bad Request
- Message de validation des données
- Certains champs sont rejetés

#### Solutions :
1. **Vérifier les champs requis**
   - Titre : obligatoire
   - Fichier : obligatoire
   - Description : optionnel mais recommandé

2. **Vérifier les formats**
   - Prix : nombre positif
   - Tags : tableau de chaînes
   - Genre : chaîne de caractères

3. **Vérifier les valeurs**
   ```javascript
   // Exemple de données valides
   {
     title: "Mon Audio",
     description: "Description de mon audio",
     genre: "rap",
     tags: ["hip-hop", "sénégal"],
     is_premium: false,
     price: 0,
     license: "standard"
   }
   ```

## 🧪 Tests de Diagnostic

### Test 1 : Vérifier la connectivité
```bash
# Tester l'API
curl http://localhost:8000/api/audio/
curl http://localhost:8000/api/videos/
```

### Test 2 : Tester l'authentification
```bash
# Créer un artiste de test
curl -X POST http://localhost:8000/api/artists/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "testpass123",
    "password_confirm": "testpass123",
    "phone": "+221701234567",
    "biography": "Test artist",
    "social_media": {}
  }'

# Se connecter
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'
```

### Test 3 : Tester l'upload (avec token)
```bash
# Remplacer YOUR_TOKEN par le token obtenu
curl -X POST http://localhost:8000/api/audio/ \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Audio",
    "description": "Test description",
    "genre": "test",
    "tags": ["test"],
    "is_premium": false,
    "price": 0,
    "license": "standard"
  }'
```

## 🔧 Configuration Frontend

### Vérifier les services
```typescript
// audioService.ts
private baseUrl = '/api/audio';  // ✅ Correct

// videoService.ts  
private baseUrl = '/api/videos'; // ✅ Correct
```

### Vérifier l'API Client
```typescript
// apiClient.ts
const apiClient = axios.create({
  baseURL: 'http://localhost:8000',  // ✅ Correct
  timeout: 30000,
});
```

## 🚀 Instructions de Test

### 1. Test Complet Frontend
1. Aller sur `http://localhost:8082/artist-dashboard`
2. Se connecter avec un compte artiste
3. Aller dans l'onglet "Publier Audio"
4. Remplir le formulaire :
   - Titre : "Test Audio"
   - Description : "Audio de test"
   - Genre : "test"
   - Sélectionner un fichier audio
5. Cliquer sur "Publier l'Audio"
6. Vérifier dans l'onglet "Mes Audios"

### 2. Test Vidéo
1. Aller dans l'onglet "Publier Vidéo"
2. Remplir le formulaire :
   - Titre : "Test Vidéo"
   - Description : "Vidéo de test"
   - Genre : "test"
   - Sélectionner un fichier vidéo
3. Cliquer sur "Publier la Vidéo"
4. Vérifier dans l'onglet "Mes Vidéos"

## 📊 Logs de Debug

### Console Frontend
```javascript
// Activer les logs détaillés
localStorage.setItem('debug', 'true');

// Vérifier les tokens
console.log('Access Token:', localStorage.getItem('access_token'));
console.log('User Data:', localStorage.getItem('userData'));
```

### Logs Backend
```bash
# Voir les logs Django
python manage.py runserver 8000 --verbosity=2

# Voir les requêtes
tail -f logs/django.log
```

## 🆘 Support

### Si rien ne fonctionne :
1. **Redémarrer les serveurs**
   ```bash
   # Backend
   pkill -f "python manage.py runserver"
   python manage.py runserver 8000
   
   # Frontend
   pkill -f "npm run dev"
   npm run dev
   ```

2. **Vider le cache**
   ```bash
   # Vider le cache du navigateur
   # Ou utiliser Ctrl+Shift+R (hard refresh)
   ```

3. **Vérifier les dépendances**
   ```bash
   # Backend
   pip install -r requirements.txt
   
   # Frontend
   npm install
   ```

4. **Contacter le support**
   - Fournir les logs d'erreur
   - Décrire les étapes reproduites
   - Inclure les informations système

---

**🎯 La publication de contenu devrait maintenant fonctionner correctement !**
