# Test de Connectivité SunuAudio

Ce guide vous aide à vérifier que le frontend React et le backend Django sont correctement connectés.

## 🚀 Démarrage Rapide

### 1. Démarrer le Backend Django

```bash
# Dans le répertoire Backend_audio
cd Backend_audio
python start_backend.py
```

Le serveur Django démarrera sur `http://localhost:8000`

### 2. Démarrer le Frontend React

```bash
# Dans le répertoire racine
npm run dev
```

Le frontend démarrera sur `http://localhost:8080`

### 3. Tester la Connectivité

Accédez à `http://localhost:8080/connectivity` pour voir le test de connectivité en temps réel.

## 🔍 Test Manuel des Endpoints

### Test de l'API de base
```bash
curl http://localhost:8000/api/
```

### Test de l'authentification
```bash
curl -X POST http://localhost:8000/api/token/ \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "testpassword"}'
```

### Test de l'API audio
```bash
curl http://localhost:8000/api/audio/
```

## 📊 Statuts Attendus

### ✅ Connectivité Complète
- **Frontend**: ✅ Connecté
- **Backend**: ✅ Connecté
- **Authentification**: ✅ Connecté
- **Audio API**: ✅ Connecté
- **Paiements**: ✅ Connecté

### ⚠️ Problèmes Courants

#### Backend non accessible
- Vérifiez que Django est démarré sur le port 8000
- Vérifiez les logs Django pour les erreurs
- Vérifiez que PostgreSQL est en cours d'exécution

#### Erreurs CORS
- Vérifiez que `corsheaders` est installé
- Vérifiez la configuration CORS dans `settings.py`
- Vérifiez que le frontend utilise le bon port (8080)

#### Erreurs de base de données
- Vérifiez que PostgreSQL est installé et en cours d'exécution
- Vérifiez les paramètres de connexion dans `.env`
- Exécutez `python manage.py migrate`

## 🛠️ Dépannage

### Problème: "ModuleNotFoundError: No module named 'drf_spectacular'"

**Solution:**
```bash
cd Backend_audio/sunuaudio_backend
pip install -r requirements.txt
```

### Problème: "Connection refused" sur le backend

**Solution:**
```bash
# Vérifiez que le port 8000 est libre
netstat -an | grep 8000

# Ou changez le port dans start_backend.py
```

### Problème: Erreurs CORS dans la console du navigateur

**Solution:**
1. Vérifiez que `corsheaders` est dans `INSTALLED_APPS`
2. Vérifiez que `CorsMiddleware` est dans `MIDDLEWARE`
3. Vérifiez que `CORS_ALLOWED_ORIGINS` inclut `http://localhost:8080`

### Problème: "Database connection failed"

**Solution:**
```bash
# Installez PostgreSQL si nécessaire
# Créez la base de données
createdb sunuaudio_db

# Ou utilisez SQLite pour les tests
# Modifiez DATABASES dans settings.py
```

## 🔧 Configuration Avancée

### Variables d'environnement

Créez un fichier `.env` dans `Backend_audio/sunuaudio_backend/`:

```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
DB_NAME=sunuaudio_db
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
REDIS_URL=redis://127.0.0.1:6379/1
CORS_ALLOWED_ORIGINS=http://localhost:8080,http://127.0.0.1:8080
```

### Configuration de développement

Pour le développement, vous pouvez utiliser SQLite au lieu de PostgreSQL:

```python
# Dans settings.py
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
```

## 📈 Monitoring

### Logs Django
```bash
# Voir les logs en temps réel
tail -f Backend_audio/sunuaudio_backend/logs/django.log
```

### Logs Frontend
Ouvrez les outils de développement du navigateur (F12) et regardez l'onglet Console.

### Test de Performance
```bash
# Test de charge simple
ab -n 100 -c 10 http://localhost:8000/api/
```

## 🎯 Résultats Attendus

Une fois tout configuré correctement, vous devriez voir:

1. **Page de connectivité**: Tous les indicateurs verts
2. **Console du navigateur**: Aucune erreur CORS
3. **Logs Django**: Requêtes entrantes normales
4. **API fonctionnelle**: Réponses JSON valides

## 🆘 Support

Si vous rencontrez des problèmes:

1. Vérifiez les logs Django
2. Vérifiez la console du navigateur
3. Testez les endpoints individuellement
4. Vérifiez la configuration CORS
5. Vérifiez la connectivité réseau

---

**Note**: Ce guide suppose que vous utilisez PostgreSQL. Pour les tests rapides, vous pouvez utiliser SQLite en modifiant la configuration de base de données. 