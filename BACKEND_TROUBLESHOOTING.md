# 🔧 Guide de Dépannage Backend - SunuAudio

## 🚨 Problèmes Identifiés

### 1. Erreur 404 - Endpoints manquants
```
GET /api/videos/my_videos/ - 404 Not Found
GET /api/analytics/artist/analytics/ - 404 Not Found  
GET /api/analytics/artist/revenue/ - 404 Not Found
```

### 2. Erreur 500 - Problème de slash Django
```
POST /api/audio - 500 Internal Server Error
Django APPEND_SLASH error
```

## 🛠️ Solutions

### Solution 1: Vérifier le Backend Django

1. **Démarrer le serveur Django**
```bash
cd sunuaudio_backend
python manage.py runserver
```

2. **Vérifier les migrations**
```bash
python manage.py makemigrations
python manage.py migrate
```

3. **Créer un superuser**
```bash
python manage.py createsuperuser
```

### Solution 2: Configurer les URLs

Vérifiez que votre fichier `urls.py` principal contient :

```python
# sunuaudio_backend/urls.py
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('audio.urls')),
    path('api/', include('videos.urls')),
    path('api/', include('analytics.urls')),
    path('api/', include('users.urls')),
    path('api/', include('artists.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

### Solution 3: Créer les Apps Django Manquantes

Si les apps n'existent pas, créez-les :

```bash
python manage.py startapp videos
python manage.py startapp analytics
python manage.py startapp artists
```

### Solution 4: Configurer les URLs par App

#### Audio URLs (`audio/urls.py`)
```python
from django.urls import path
from . import views

urlpatterns = [
    path('audio/', views.AudioListCreateView.as_view(), name='audio-list-create'),
    path('audio/my_audios/', views.MyAudiosView.as_view(), name='my-audios'),
    path('audio/<int:pk>/', views.AudioDetailView.as_view(), name='audio-detail'),
    path('audio/<int:pk>/update_audio/', views.AudioUpdateView.as_view(), name='audio-update'),
    path('audio/<int:pk>/purchase/', views.AudioPurchaseView.as_view(), name='audio-purchase'),
    path('audio/<int:pk>/can_access/', views.AudioAccessView.as_view(), name='audio-access'),
]
```

#### Videos URLs (`videos/urls.py`)
```python
from django.urls import path
from . import views

urlpatterns = [
    path('videos/', views.VideoListCreateView.as_view(), name='video-list-create'),
    path('videos/my_videos/', views.MyVideosView.as_view(), name='my-videos'),
    path('videos/<int:pk>/', views.VideoDetailView.as_view(), name='video-detail'),
    path('videos/<int:pk>/update_video/', views.VideoUpdateView.as_view(), name='video-update'),
    path('videos/<int:pk>/purchase/', views.VideoPurchaseView.as_view(), name='video-purchase'),
]
```

#### Analytics URLs (`analytics/urls.py`)
```python
from django.urls import path
from . import views

urlpatterns = [
    path('analytics/', views.AnalyticsListView.as_view(), name='analytics-list'),
    path('analytics/artist/analytics/', views.ArtistAnalyticsView.as_view(), name='artist-analytics'),
    path('analytics/artist/revenue/', views.ArtistRevenueView.as_view(), name='artist-revenue'),
]
```

### Solution 5: Configurer CORS

Dans `settings.py` :

```python
INSTALLED_APPS = [
    # ...
    'corsheaders',
    # ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Doit être en premier
    'django.middleware.common.CommonMiddleware',
    # ...
]

# Configuration CORS
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

CORS_ALLOW_CREDENTIALS = True
```

### Solution 6: Configurer l'Authentification

```python
# settings.py
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}
```

## 🔍 Diagnostic

### Utiliser l'outil de test API

1. Ouvrez le tableau de bord artiste
2. Cliquez sur le bouton "🔧 Test API"
3. Consultez le rapport généré

### Vérifier les logs Django

```bash
python manage.py runserver --verbosity=2
```

### Tester les endpoints manuellement

```bash
# Test de base
curl http://localhost:8000/api/audio/

# Test avec authentification
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:8000/api/audio/my_audios/
```

## 📋 Checklist de Vérification

- [ ] Backend Django démarré sur le port 8000
- [ ] Migrations appliquées
- [ ] Superuser créé
- [ ] Apps Django créées et configurées
- [ ] URLs configurées correctement
- [ ] CORS configuré
- [ ] Authentification configurée
- [ ] Endpoints testés et fonctionnels

## 🆘 Support

Si les problèmes persistent :

1. Vérifiez les logs Django dans la console
2. Utilisez l'outil de test API intégré
3. Consultez la documentation Django REST Framework
4. Vérifiez la configuration de votre environnement

---

*Dernière mise à jour : ${new Date().toLocaleDateString('fr-FR')}*
