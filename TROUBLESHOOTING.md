# Guide de Résolution des Problèmes - SunuAudio Senses Hub

## 🔍 Diagnostic des Erreurs API

### Erreurs Courantes

#### 1. Erreur 404 - Endpoint `/api/videos/my_videos/` non trouvé

**Symptômes :**
```
Failed to load resource: the server responded with a status of 404 (Not Found)
```

**Causes possibles :**
- Le serveur backend Django n'est pas démarré
- L'endpoint n'est pas correctement configuré
- Problème de routage dans `urls.py`

**Solutions :**

1. **Démarrer le serveur backend :**
   ```bash
   cd Backend_audio
   python start_backend.py
   ```

2. **Vérifier que le serveur fonctionne :**
   ```bash
   curl http://localhost:8000/api/
   ```

3. **Vérifier la configuration des URLs :**
   - Vérifiez `Backend_audio/sunuaudio_backend/sunuaudio_backend/urls.py`
   - Assurez-vous que `path('api/videos/', include('videos.urls'))` est présent

#### 2. Erreur 500 - Endpoint `/api/analytics/artist/revenue/`

**Symptômes :**
```
Failed to load resource: the server responded with a status of 500 (Internal Server Error)
```

**Causes possibles :**
- Erreur dans le code backend
- Problème de base de données
- Exception non gérée dans les vues Django

**Solutions :**

1. **Vérifier les logs du serveur :**
   ```bash
   # Dans le terminal où le serveur Django tourne
   # Regardez les messages d'erreur
   ```

2. **Vérifier la base de données :**
   ```bash
   cd Backend_audio/sunuaudio_backend
   python manage.py check
   python manage.py migrate
   ```

3. **Tester l'endpoint directement :**
   ```bash
   curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/analytics/artist/revenue/
   ```

#### 3. Erreur d'authentification

**Symptômes :**
```
401 Unauthorized
```

**Solutions :**

1. **Vérifier le token d'authentification :**
   - Ouvrez les DevTools (F12)
   - Allez dans Application > Local Storage
   - Vérifiez que `access_token` existe et n'est pas expiré

2. **Se reconnecter :**
   - Déconnectez-vous et reconnectez-vous
   - Le token sera automatiquement rafraîchi

### 🛠️ Outils de Diagnostic

#### 1. Composant de Diagnostic API

Utilisez le composant de diagnostic dans l'onglet "Paramètres" du tableau de bord :

1. Allez dans le tableau de bord artiste
2. Cliquez sur l'onglet "Paramètres"
3. Trouvez la section "Diagnostic API"
4. Cliquez sur "Lancer le diagnostic"

#### 2. Test Manuel des Endpoints

```bash
# Test de connectivité générale
curl http://localhost:8000/api/

# Test des endpoints spécifiques (avec authentification)
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/videos/my_videos/
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/analytics/artist/revenue/
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/analytics/artist/analytics/
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/audio/my_audios/
```

#### 3. Vérification du Backend

```bash
# Démarrer le serveur
cd Backend_audio
python start_backend.py

# Vérifier les migrations
cd sunuaudio_backend
python manage.py migrate

# Créer un superutilisateur si nécessaire
python manage.py createsuperuser

# Vérifier la configuration
python manage.py check
```

### 🔧 Configuration

#### Variables d'environnement

Vérifiez le fichier `.env` dans le dossier backend :

```env
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///db.sqlite3
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

#### Configuration CORS

Assurez-vous que CORS est configuré pour permettre les requêtes depuis le frontend :

```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

CORS_ALLOW_CREDENTIALS = True
```

### 📊 Monitoring

#### Logs du Serveur

Surveillez les logs du serveur Django pour détecter les erreurs :

```bash
# Démarrer le serveur en mode debug
python manage.py runserver --verbosity=2
```

#### Console du Navigateur

Ouvrez les DevTools (F12) et surveillez :
- Onglet Console pour les erreurs JavaScript
- Onglet Network pour les requêtes API
- Onglet Application pour les tokens d'authentification

### 🚀 Démarrage Rapide

1. **Démarrer le backend :**
   ```bash
   cd Backend_audio
   python start_backend.py
   ```

2. **Démarrer le frontend :**
   ```bash
   cd sunuaudio-senses-hub-main
   npm run dev
   ```

3. **Tester la connectivité :**
   - Ouvrez http://localhost:3000
   - Connectez-vous en tant qu'artiste
   - Allez dans Paramètres > Diagnostic API
   - Lancez le diagnostic

### 📞 Support

Si les problèmes persistent :

1. Vérifiez que tous les services sont démarrés
2. Consultez les logs d'erreur
3. Testez les endpoints individuellement
4. Vérifiez la configuration de la base de données
5. Assurez-vous que les migrations sont à jour

### 🔄 Gestion d'Erreur Améliorée

Le code a été mis à jour pour gérer les erreurs de manière plus robuste :

- Chaque endpoint est testé individuellement
- Des données de fallback sont fournies en cas d'erreur
- Les erreurs sont loggées de manière détaillée
- L'interface utilisateur reste fonctionnelle même en cas d'erreur API
