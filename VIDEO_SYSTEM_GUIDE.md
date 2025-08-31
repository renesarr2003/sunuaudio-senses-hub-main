# 🎬 Guide Complet - Système Vidéo

## 📋 Vue d'Ensemble

Le système vidéo permet aux artistes de :
- ✅ Publier des vidéos avec leurs propres prix
- ✅ Gérer leur catalogue vidéo
- ✅ Voir les analytics de leurs vidéos
- ✅ Monétiser leur contenu vidéo
- ✅ Avoir un contrôle total sur leurs publications

## 🏗️ Architecture

### Backend (Django)
- **Modèle** : `VideoTrack` - Gestion des vidéos
- **Modèle** : `VideoPurchase` - Gestion des achats
- **API** : Endpoints REST pour CRUD vidéo
- **Stockage** : Fichiers vidéo dans `media/videos/`

### Frontend (React)
- **Service** : `videoService.ts` - Communication API
- **Pages** : 
  - `VideoCatalogPage.tsx` - Catalogue public
  - `ArtistDashboard.tsx` - Gestion artiste
- **Composants** : `VideoUploadTest.tsx` - Tests

## 🚀 Installation et Configuration

### 1. Backend Setup
```bash
# Créer les migrations
cd sunuaudio-senses-hub-main/Backend_audio/sunuaudio_backend
python manage.py makemigrations videos
python manage.py migrate

# Créer les dossiers media
mkdir media/videos
mkdir media/thumbnails
```

### 2. Frontend Setup
```bash
# Les composants sont déjà créés
# Vérifier que les routes sont ajoutées dans App.tsx
```

## 📡 API Endpoints

### Vidéos
- `GET /api/videos/` - Liste toutes les vidéos
- `POST /api/videos/` - Créer une vidéo
- `GET /api/videos/{id}/` - Détails d'une vidéo
- `PUT /api/videos/{id}/` - Modifier une vidéo
- `DELETE /api/videos/{id}/` - Supprimer une vidéo

### Actions Spéciales
- `GET /api/videos/my_videos/` - Mes vidéos (artiste)
- `POST /api/videos/{id}/purchase/` - Acheter une vidéo
- `GET /api/videos/{id}/can_access/` - Vérifier l'accès
- `POST /api/videos/{id}/record_view/` - Enregistrer une vue

### Achats
- `GET /api/video-purchases/` - Mes achats vidéo

## 🎯 Fonctionnalités

### Pour les Artistes
1. **Publication de Vidéos**
   - Upload de fichiers vidéo (MP4, AVI, MOV, etc.)
   - Ajout de thumbnails (optionnel)
   - Définition du prix (gratuit ou premium)
   - Métadonnées (titre, description, genre, tags)

2. **Gestion du Catalogue**
   - Voir toutes ses vidéos
   - Modifier les informations
   - Supprimer des vidéos
   - Voir les statistiques

3. **Monétisation**
   - Fixer des prix personnalisés
   - Gérer les licences
   - Suivre les revenus

### Pour les Utilisateurs
1. **Découverte**
   - Parcourir le catalogue vidéo
   - Rechercher par titre, artiste, genre
   - Filtrer par prix (gratuit/premium)

2. **Achat et Visionnage**
   - Acheter des vidéos premium
   - Regarder des vidéos gratuites
   - Accès permanent aux achats

## 🧪 Tests

### Test Backend
```bash
cd sunuaudio-senses-hub-main
python test_video_system.py
```

### Test Frontend
1. Aller sur `http://localhost:8082/connectivity`
2. Utiliser le composant "Test d'Upload Vidéo"
3. Vérifier les logs dans la console

### Test Complet
1. Créer un compte artiste
2. Se connecter
3. Aller sur le tableau de bord
4. Publier une vidéo
5. Vérifier dans le catalogue

## 📊 Modèle de Données

### VideoTrack
```python
{
    "id": 1,
    "title": "Ma Vidéo",
    "artist": {
        "id": 1,
        "username": "artiste1",
        "email": "artiste@example.com"
    },
    "video_file": "videos/ma_video.mp4",
    "thumbnail": "thumbnails/thumbnail.jpg",
    "is_premium": true,
    "price": 1000.00,
    "description": "Description de la vidéo",
    "duration": 180,
    "genre": "rap",
    "tags": ["hip-hop", "sénégal"],
    "license": "standard",
    "view_count": 150,
    "resolution": "1080p",
    "file_size": 52428800,
    "created_at": "2024-01-01T12:00:00Z",
    "updated_at": "2024-01-01T12:00:00Z",
    "is_purchased": false
}
```

### VideoPurchase
```python
{
    "id": 1,
    "video_track": {...},
    "payment": {
        "id": 1,
        "amount": 1000.00,
        "status": "completed",
        "created_at": "2024-01-01T12:00:00Z"
    },
    "purchased_at": "2024-01-01T12:00:00Z"
}
```

## 🔧 Configuration

### Formats Supportés
- **Vidéos** : MP4, AVI, MOV, WMV, FLV, WebM
- **Images** : JPG, PNG, GIF (pour thumbnails)
- **Taille max** : 100MB par vidéo

### Résolutions Supportées
- 480p (SD)
- 720p (HD)
- 1080p (Full HD)
- 4K (Ultra HD)

## 🎨 Interface Utilisateur

### Tableau de Bord Artiste
- **Onglet "Publier Vidéo"** : Formulaire d'upload
- **Onglet "Mes Vidéos"** : Gestion du catalogue
- **Onglet "Analytics"** : Statistiques vidéo
- **Onglet "Revenus"** : Gains vidéo

### Catalogue Public
- **Vue Grille** : Affichage en cartes
- **Vue Liste** : Affichage détaillé
- **Filtres** : Genre, prix, recherche
- **Pagination** : Navigation entre pages

## 🛠️ Développement

### Ajouter une Nouvelle Fonctionnalité
1. Modifier le modèle `VideoTrack` si nécessaire
2. Créer les migrations : `python manage.py makemigrations`
3. Appliquer : `python manage.py migrate`
4. Mettre à jour les sérialiseurs
5. Ajouter les vues API
6. Créer les composants frontend
7. Tester avec le script de test

### Debugging
- **Logs Backend** : Vérifier les logs Django
- **Logs Frontend** : Console du navigateur
- **API** : Utiliser les outils de test
- **Base de données** : Vérifier les migrations

## 📈 Analytics et Métriques

### Métriques Vidéo
- Nombre de vues
- Temps de visionnage
- Taux de conversion (achats/vues)
- Revenus par vidéo
- Performance par genre

### Rapports Disponibles
- Vue d'ensemble des performances
- Top vidéos par vues
- Top vidéos par revenus
- Évolution temporelle

## 🔒 Sécurité

### Authentification
- JWT tokens pour l'API
- Vérification des permissions artiste
- Protection des endpoints sensibles

### Validation
- Vérification des types de fichiers
- Validation des tailles de fichiers
- Sanitisation des métadonnées

### Stockage
- Fichiers sécurisés dans media/
- Accès contrôlé aux vidéos premium
- Sauvegarde automatique

## 🚀 Déploiement

### Production
1. Configurer le stockage cloud (AWS S3, etc.)
2. Optimiser les vidéos (compression)
3. Configurer CDN pour la diffusion
4. Mettre en place la surveillance

### Performance
- Streaming adaptatif
- Cache des métadonnées
- Optimisation des requêtes DB
- Compression des fichiers

## 📞 Support

### Problèmes Courants
1. **Upload échoue** : Vérifier la taille et le format
2. **Vidéo ne joue pas** : Vérifier le codec
3. **Permissions** : Vérifier l'authentification
4. **Performance** : Vérifier la compression

### Contact
- Documentation technique : Ce guide
- Tests automatisés : `test_video_system.py`
- Logs détaillés : Console et serveur

---

**🎬 Le système vidéo est maintenant prêt à être utilisé !**
