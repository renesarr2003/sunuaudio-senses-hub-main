# 🎵 Guide de Dépannage - Upload Audio

## 🔍 Diagnostic du Problème

### 1. Vérifier le Backend
```bash
# Tester si le backend répond
curl -X GET http://localhost:8000/api/audio/

# Tester la création d'un artiste
python debug_audio_upload.py
```

### 2. Vérifier les Logs Frontend
1. Ouvrir la console du navigateur (F12)
2. Aller sur la page de connectivité : `http://localhost:8082/connectivity`
3. Utiliser le composant "Test d'Upload Audio"
4. Vérifier les logs dans la console

### 3. Vérifier l'Authentification
- S'assurer d'être connecté avec un compte artiste
- Vérifier que le token JWT est valide
- Tester la connexion avec : `http://localhost:8082/connectivity`

## 🛠️ Solutions Courantes

### Problème 1: Erreur 401 (Non autorisé)
**Symptôme:** `401 Unauthorized`
**Solution:**
1. Se reconnecter avec un compte artiste
2. Vérifier que le token est présent dans le localStorage
3. Tester l'authentification sur la page de connectivité

### Problème 2: Erreur 400 (Données invalides)
**Symptôme:** `400 Bad Request`
**Solution:**
1. Vérifier que tous les champs requis sont remplis
2. S'assurer que le fichier audio est valide
3. Vérifier le format du fichier (MP3, WAV, etc.)

### Problème 3: Erreur 500 (Erreur serveur)
**Symptôme:** `500 Internal Server Error`
**Solution:**
1. Vérifier les logs du backend Django
2. S'assurer que le dossier `media/` existe et est accessible
3. Vérifier les permissions du dossier

### Problème 4: Fichier non uploadé
**Symptôme:** Le fichier n'apparaît pas dans la liste
**Solution:**
1. Vérifier la taille du fichier (max 50MB)
2. S'assurer que le format est supporté
3. Vérifier la connexion internet

## 🧪 Tests de Diagnostic

### Test 1: Backend de Base
```bash
cd sunuaudio-senses-hub-main
python debug_audio_upload.py
```

### Test 2: Frontend Simple
1. Aller sur `http://localhost:8082/connectivity`
2. Utiliser le composant "Test d'Upload Audio"
3. Sélectionner un fichier audio
4. Cliquer sur "Tester l'Upload"
5. Vérifier les logs dans la console

### Test 3: Tableau de Bord Complet
1. Se connecter avec un compte artiste
2. Aller sur `http://localhost:8082/artist-dashboard`
3. Essayer de publier un audio
4. Vérifier les erreurs dans la console

## 📋 Checklist de Vérification

### Backend
- [ ] Serveur Django démarré sur le port 8000
- [ ] Endpoint `/api/audio/` accessible
- [ ] Dossier `media/` créé et accessible
- [ ] Migrations appliquées
- [ ] Compte artiste créé

### Frontend
- [ ] Serveur Vite démarré sur le port 8082
- [ ] Authentification fonctionnelle
- [ ] Token JWT valide
- [ ] Composants UI chargés correctement
- [ ] Service audioService accessible

### Fichier Audio
- [ ] Format supporté (MP3, WAV, FLAC, AAC)
- [ ] Taille < 50MB
- [ ] Fichier non corrompu
- [ ] Nom de fichier valide

## 🔧 Corrections Techniques

### 1. Créer le dossier media
```bash
cd sunuaudio-senses-hub-main/Backend_audio/sunuaudio_backend
mkdir media
mkdir media/audios
```

### 2. Vérifier les permissions
```bash
# Sur Linux/Mac
chmod 755 media/
chmod 755 media/audios/

# Sur Windows
# S'assurer que le dossier est accessible en écriture
```

### 3. Redémarrer les serveurs
```bash
# Backend
cd sunuaudio-senses-hub-main/Backend_audio/sunuaudio_backend
python manage.py runserver 8000

# Frontend (nouveau terminal)
cd sunuaudio-senses-hub-main
npm run dev
```

## 📞 Support

Si le problème persiste :
1. Vérifier les logs complets du backend
2. Vérifier les logs complets du frontend
3. Tester avec un fichier audio simple
4. Vérifier la configuration CORS
5. Tester avec un autre navigateur

## 🎯 Test Final

Une fois les corrections appliquées :
1. Créer un compte artiste
2. Se connecter
3. Aller sur le tableau de bord
4. Publier un audio de test
5. Vérifier qu'il apparaît dans "Mes Audios"

