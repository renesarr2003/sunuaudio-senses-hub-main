# 🔧 Guide de Résolution des Problèmes de Connexion - SunuAudio

## 🚨 Problèmes Identifiés et Solutions

### **1. Problème d'URL API**
**Problème**: Le frontend utilise `http://localhost:8000/api` mais l'exemple montre `/api/v1`

**Solution**: ✅ **CORRIGÉ**
- Frontend configuré pour utiliser `http://localhost:8000/api`
- Fichier `.env` créé avec la bonne configuration

### **2. Problème de Configuration CORS**
**Problème**: Le frontend ne peut pas se connecter au backend à cause des restrictions CORS

**Solution**: ✅ **CORRIGÉ**
- Ajout de `http://localhost:5173` (Vite dev server) dans `CORS_ALLOWED_ORIGINS`
- Activation de `CORS_ALLOW_ALL_ORIGINS = True` en mode développement

### **3. Problème d'URLs dupliquées**
**Problème**: Conflit entre les URLs dans `urls.py` principal et les apps

**Solution**: ✅ **CORRIGÉ**
- Déplacement de l'endpoint d'inscription vers les URLs principales
- Suppression des URLs dupliquées dans `users/urls.py`

### **4. Problème de Gestion d'Erreurs**
**Problème**: Erreurs 401 non gérées correctement

**Solution**: ✅ **CORRIGÉ**
- Amélioration de la gestion des erreurs dans les vues
- Ajout de logging détaillé pour le diagnostic
- Meilleure gestion des exceptions

## 🛠️ Scripts de Diagnostic

### **Script de Test Complet**
```bash
python test_connection_improved.py
```

### **Script de Démarrage Automatique**
```bash
python start_and_test.py
```

### **Script de Gestion des Utilisateurs**
```bash
cd Backend_audio/sunuaudio_backend
python manage_users.py list
python manage_users.py fix-emails
python manage_users.py check-duplicates
```

## 🔍 Tests de Diagnostic

### **1. Test de Connexion Backend**
```bash
# Dans le répertoire racine
python test_connection_improved.py
```

### **2. Test de Démarrage Automatique**
```bash
# Démarre le backend et teste la connexion
python start_and_test.py
```

### **3. Test des Endpoints API**
```bash
# Test manuel avec curl
curl http://localhost:8000/api/token/
curl http://localhost:8000/api/users/
curl http://localhost:8000/api/audio/
```

## 📋 Checklist de Vérification

### **Backend Django**
- [ ] Serveur démarré sur `http://localhost:8000`
- [ ] Migrations appliquées
- [ ] Superutilisateur créé
- [ ] CORS configuré
- [ ] URLs correctes

### **Frontend React**
- [ ] Fichier `.env` créé
- [ ] `VITE_API_URL=http://localhost:8000/api`
- [ ] Serveur démarré sur `http://localhost:8080`
- [ ] Pas d'erreurs CORS

### **Base de Données**
- [ ] Utilisateurs avec emails valides
- [ ] Pas d'emails dupliqués
- [ ] Pas d'emails vides

## 🚀 Démarrage Rapide

### **1. Démarrer le Backend**
```bash
cd Backend_audio/sunuaudio_backend
python manage.py runserver 0.0.0.0:8000
```

### **2. Démarrer le Frontend**
```bash
npm run dev
# ou
yarn dev
```

### **3. Tester la Connexion**
```bash
python test_connection_improved.py
```

## 🔧 Corrections Appliquées

### **1. Configuration Frontend**
- ✅ Fichier `.env` créé
- ✅ URL API corrigée
- ✅ Timeout ajouté à axios

### **2. Configuration Backend**
- ✅ CORS amélioré
- ✅ URLs corrigées
- ✅ Gestion d'erreurs améliorée
- ✅ Logging détaillé

### **3. Base de Données**
- ✅ Utilisateur avec email vide supprimé
- ✅ Pas de doublons d'emails
- ✅ Validation améliorée

### **4. Services Frontend**
- ✅ Meilleure gestion des erreurs
- ✅ Messages d'erreur en français
- ✅ Diagnostic amélioré

## 📊 Monitoring

### **Logs à Surveiller**
```bash
# Backend Django
tail -f Backend_audio/sunuaudio_backend/logs/django.log

# Frontend (Console du navigateur)
F12 > Console
```

### **Endpoints à Tester**
- `http://localhost:8000/admin/` - Interface admin
- `http://localhost:8000/api/docs/` - Documentation API
- `http://localhost:8000/api/token/` - Authentification
- `http://localhost:8000/api/users/register/` - Inscription

## 🆘 Problèmes Courants

### **1. Backend non accessible**
**Solution**: Vérifiez que le serveur Django est démarré sur le port 8000

### **2. Erreur CORS**
**Solution**: Vérifiez la configuration CORS dans `settings.py`

### **3. Erreur 401 sur l'authentification**
**Solution**: Vérifiez les credentials et la configuration JWT

### **4. Erreur de base de données**
**Solution**: Appliquez les migrations et vérifiez les utilisateurs

## 📞 Support

Si vous rencontrez encore des problèmes :

1. **Vérifiez les logs Django** dans la console
2. **Vérifiez la console du navigateur** (F12)
3. **Testez les endpoints** avec le script de diagnostic
4. **Vérifiez la configuration** dans les fichiers `.env` et `settings.py`

## ✅ Statut Actuel

- ✅ **Backend**: Configuré et fonctionnel
- ✅ **Frontend**: Configuré avec la bonne URL
- ✅ **Base de données**: Nettoyée et fonctionnelle
- ✅ **CORS**: Configuré pour le développement
- ✅ **Authentification**: Endpoints fonctionnels
- ✅ **Inscription**: Validation améliorée

**Le système devrait maintenant fonctionner correctement !** 🎉 