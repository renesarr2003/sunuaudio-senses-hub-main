# 🎵 Guide de Dépannage - Upload Frontend

## 🔍 Diagnostic du Problème de Publication

### 1. **Vérifier l'État de l'Authentification**

Ouvrez la console du navigateur (F12) et tapez :
```javascript
// Vérifier si l'utilisateur est connecté
console.log('Token:', localStorage.getItem('access_token'));
console.log('User:', localStorage.getItem('userData'));

// Vérifier l'état de l'authentification
console.log('Is Authenticated:', !!localStorage.getItem('access_token'));
```

### 2. **Vérifier les Erreurs Console**

1. Ouvrir les outils de développement (F12)
2. Aller dans l'onglet "Console"
3. Chercher les erreurs en rouge
4. Les erreurs courantes :
   - `401 Unauthorized` : Problème d'authentification
   - `404 Not Found` : Endpoint incorrect
   - `500 Internal Server Error` : Problème backend
   - `Network Error` : Serveur non accessible

### 3. **Tester la Connectivité API**

Utilisez le composant de test sur `http://localhost:8082/connectivity` :
1. Aller dans la section "Test Upload Artiste - Diagnostic"
2. Cliquer sur "Test Connectivité"
3. Vérifier les résultats

### 4. **Vérifier les URLs des Services**

Les services doivent utiliser les bonnes URLs :
```typescript
// ✅ Correct
private baseUrl = '/audio';      // Devient http://localhost:8000/api/audio
private baseUrl = '/videos';     // Devient http://localhost:8000/api/videos

// ❌ Incorrect
private baseUrl = '/api/audio';  // Devient http://localhost:8000/api/api/audio
private baseUrl = '/api/videos'; // Devient http://localhost:8000/api/api/videos
```

## 🛠️ Solutions aux Problèmes Courants

### Problème 1 : "Le bouton ne répond pas"

**Symptômes :**
- Le bouton ne réagit pas au clic
- Pas d'erreur visible

**Solutions :**
1. **Vérifier l'authentification**
   ```javascript
   // Dans la console
   if (!localStorage.getItem('access_token')) {
     alert('Vous devez être connecté');
     window.location.href = '/auth';
   }
   ```

2. **Vérifier le rôle utilisateur**
   ```javascript
   const userData = JSON.parse(localStorage.getItem('userData') || '{}');
   if (userData.role !== 'artist') {
     alert('Seuls les artistes peuvent publier du contenu');
   }
   ```

3. **Vérifier les erreurs JavaScript**
   - Ouvrir la console (F12)
   - Chercher les erreurs en rouge
   - Corriger les erreurs de syntaxe

### Problème 2 : "Erreur 401 Unauthorized"

**Symptômes :**
- Message d'erreur 401
- Upload échoue

**Solutions :**
1. **Se reconnecter**
   ```javascript
   // Vider le cache et se reconnecter
   localStorage.clear();
   window.location.href = '/auth';
   ```

2. **Vérifier le token**
   ```javascript
   const token = localStorage.getItem('access_token');
   console.log('Token valide:', !!token);
   ```

3. **Rafraîchir le token**
   - Aller sur la page de connexion
   - Se reconnecter
   - Retourner au tableau de bord

### Problème 3 : "Erreur 404 Not Found"

**Symptômes :**
- Message d'erreur 404
- Endpoint non trouvé

**Solutions :**
1. **Vérifier les URLs des services**
   - Les services doivent utiliser `/audio` et `/videos`
   - Pas `/api/audio` ou `/api/videos`

2. **Vérifier la configuration API**
   ```typescript
   // apiClient.ts
   const API_BASE_URL = 'http://localhost:8000/api';
   ```

3. **Vérifier que le backend fonctionne**
   - Démarrer le serveur backend
   - Tester l'endpoint directement

### Problème 4 : "Fichier non sélectionné"

**Symptômes :**
- Message "Veuillez sélectionner un fichier"
- Upload échoue

**Solutions :**
1. **Vérifier le type de fichier**
   ```html
   <!-- Audio -->
   <input type="file" accept="audio/*" />
   
   <!-- Vidéo -->
   <input type="file" accept="video/*" />
   ```

2. **Vérifier la taille du fichier**
   - Limite : 100MB
   - Compresser si nécessaire

3. **Vérifier le nom du fichier**
   - Éviter les caractères spéciaux
   - Utiliser des noms simples

## 🧪 Tests de Diagnostic

### Test 1 : Vérifier l'API Client
```javascript
// Dans la console
const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
});

// Tester un endpoint
apiClient.get('/audio/')
  .then(response => console.log('✅ API accessible:', response.data))
  .catch(error => console.error('❌ Erreur API:', error));
```

### Test 2 : Vérifier l'Upload
```javascript
// Créer un fichier de test
const testFile = new File(['test content'], 'test.mp3', { type: 'audio/mpeg' });

// Tester l'upload
const formData = new FormData();
formData.append('title', 'Test');
formData.append('audio_file', testFile);

fetch('http://localhost:8000/api/audio/', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
  },
  body: formData
})
.then(response => console.log('✅ Upload test:', response))
.catch(error => console.error('❌ Erreur upload:', error));
```

### Test 3 : Vérifier l'Authentification
```javascript
// Vérifier le token
const token = localStorage.getItem('access_token');
if (token) {
  // Décoder le token (partie payload)
  const payload = JSON.parse(atob(token.split('.')[1]));
  console.log('Token payload:', payload);
  console.log('Expire le:', new Date(payload.exp * 1000));
}
```

## 🔧 Corrections Rapides

### Correction 1 : Réinitialiser l'état
```javascript
// Vider le cache et redémarrer
localStorage.clear();
sessionStorage.clear();
window.location.reload();
```

### Correction 2 : Forcer la reconnexion
```javascript
// Rediriger vers la page de connexion
window.location.href = '/auth';
```

### Correction 3 : Vérifier les services
```typescript
// Vérifier que les services utilisent les bonnes URLs
class AudioService {
  private baseUrl = '/audio';  // ✅ Correct
  // private baseUrl = '/api/audio';  // ❌ Incorrect
}
```

## 📊 Logs de Debug

### Activer les logs détaillés
```javascript
// Dans la console
localStorage.setItem('debug', 'true');

// Vérifier les requêtes réseau
// Aller dans l'onglet "Network" des outils de développement
```

### Vérifier les requêtes
1. Ouvrir les outils de développement (F12)
2. Aller dans l'onglet "Network"
3. Essayer d'uploader un fichier
4. Vérifier les requêtes envoyées

## 🆘 Support

### Si rien ne fonctionne :
1. **Redémarrer le frontend**
   ```bash
   npm run dev
   ```

2. **Vider le cache du navigateur**
   - Ctrl+Shift+R (hard refresh)
   - Ou vider le cache dans les paramètres

3. **Vérifier les dépendances**
   ```bash
   npm install
   ```

4. **Contacter le support**
   - Fournir les logs de la console
   - Décrire les étapes reproduites
   - Inclure les informations système

---

**🎯 Utilisez le composant de test sur `/connectivity` pour diagnostiquer le problème !**
