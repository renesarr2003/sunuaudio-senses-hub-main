# 🎨 Guide du Tableau de Bord Artiste - SunuAudio

## 📋 Vue d'ensemble

Le tableau de bord artiste est une interface complète qui permet aux artistes de :
- **Publier du contenu audio** (gratuit ou premium)
- **Analyser leurs performances** (écoutes, revenus)
- **Gérer leurs revenus** et suivre leurs ventes
- **Configurer leurs paramètres** de compte

## 🚀 Comment Accéder au Tableau de Bord

### 1. Créer un Compte Artiste
1. Allez sur `http://localhost:8082/artist-registration`
2. Remplissez le formulaire d'inscription artiste
3. Utilisez un email valide (ex: `artiste@example.com`)

### 2. Se Connecter
1. Allez sur `http://localhost:8082/auth`
2. Connectez-vous avec vos identifiants artiste
3. Vous serez automatiquement redirigé vers le tableau de bord

### 3. Accéder au Tableau de Bord
- URL directe : `http://localhost:8082/artist-dashboard`
- Ou via le menu après connexion

## 🎵 Fonctionnalités Principales

### 📤 Publication de Contenu

#### Publier un Audio
1. **Onglet "Publier"** dans le tableau de bord
2. Remplissez le formulaire :
   - **Titre** : Nom de votre morceau
   - **Description** : Description détaillée
   - **Genre** : Style musical (rap, hip-hop, etc.)
   - **Tags** : Mots-clés séparés par des virgules
   - **Licence** : Type de licence (standard, creative commons, commercial)
   - **Contenu Premium** : Cochez pour vendre l'audio
   - **Prix** : Prix en FCFA (si premium)
   - **Fichier Audio** : Sélectionnez votre fichier (.mp3, .wav, etc.)

#### Types de Contenu
- **Gratuit** : Accessible à tous les utilisateurs
- **Premium** : Payant, génère des revenus

### 📊 Analytics et Statistiques

#### Métriques Disponibles
- **Total Écoutes** : Nombre total d'écoutes de vos audios
- **Revenus Totaux** : Gains générés par vos ventes
- **Audios Publiés** : Nombre de morceaux publiés
- **Moyenne Écoutes** : Écoutes moyennes par audio

#### Périodes d'Analyse
- **30 jours** (par défaut)
- **7 jours** : Semaine en cours
- **90 jours** : Trimestre

### 💰 Gestion des Revenus

#### Informations Disponibles
- **Revenus Totaux** : Montant total gagné
- **Nombre de Ventes** : Nombre d'achats effectués
- **Derniers Paiements** : Historique des transactions récentes
- **Revenus Mensuels** : Évolution des gains par mois

#### Calcul des Revenus
- **Contenu Premium** : 100% du prix de vente
- **Contenu Gratuit** : Pas de revenus directs
- **Paiements** : Traités automatiquement

### ⚙️ Paramètres du Compte

#### Informations Visibles
- **Email** : Adresse email du compte
- **Nom d'utilisateur** : Nom d'artiste
- **Rôle** : Statut artiste
- **Date de création** : Date d'inscription

#### Actions Disponibles
- **Modifier le Profil** : Mettre à jour les informations
- **Changer le Mot de Passe** : Sécuriser le compte
- **Paramètres de Notification** : Gérer les alertes

## 🎯 Workflow Typique d'un Artiste

### 1. Première Connexion
```
1. Créer un compte artiste
2. Se connecter
3. Accéder au tableau de bord
4. Configurer le profil
```

### 2. Publication de Contenu
```
1. Aller dans l'onglet "Publier"
2. Remplir les informations du morceau
3. Choisir gratuit ou premium
4. Uploader le fichier audio
5. Publier
```

### 3. Suivi des Performances
```
1. Consulter l'onglet "Analytics"
2. Vérifier les statistiques d'écoute
3. Analyser les tendances
4. Identifier les audios populaires
```

### 4. Gestion des Revenus
```
1. Aller dans l'onglet "Revenus"
2. Vérifier les gains totaux
3. Consulter l'historique des ventes
4. Planifier les retraits
```

## 🔧 Fonctionnalités Techniques

### Upload de Fichiers
- **Formats Supportés** : MP3, WAV, FLAC, AAC
- **Taille Maximale** : 50 MB par fichier
- **Qualité Recommandée** : 320 kbps minimum

### Sécurité
- **Authentification** : JWT Token
- **Autorisation** : Seuls les artistes peuvent accéder
- **Validation** : Vérification des fichiers uploadés

### Performance
- **Cache** : Mise en cache des analytics
- **Optimisation** : Chargement asynchrone des données
- **Responsive** : Interface adaptée mobile/desktop

## 📱 Interface Utilisateur

### Design
- **Thème** : Sombre avec accents jaunes
- **Navigation** : Onglets intuitifs
- **Responsive** : Adapté à tous les écrans

### Composants
- **Cards** : Affichage des métriques
- **Tabs** : Navigation entre sections
- **Forms** : Formulaires de publication
- **Charts** : Graphiques de performance

## 🚨 Dépannage

### Problèmes Courants

#### Erreur de Connexion
```
Symptôme : Impossible d'accéder au tableau de bord
Solution : 
1. Vérifier que vous êtes connecté
2. Vérifier que votre compte est de type "artist"
3. Recharger la page
```

#### Erreur d'Upload
```
Symptôme : Impossible de publier un audio
Solution :
1. Vérifier le format du fichier
2. Vérifier la taille du fichier
3. Vérifier la connexion internet
```

#### Analytics Non Disponibles
```
Symptôme : Pas de données dans les analytics
Solution :
1. Vérifier que vous avez publié des audios
2. Attendre quelques minutes pour les mises à jour
3. Vérifier la période sélectionnée
```

### Support Technique
- **Console Browser** : F12 pour voir les erreurs
- **Logs Backend** : Vérifier les logs Django
- **Tests de Connectivité** : Page `/connectivity`

## 🎉 Bonnes Pratiques

### Publication de Contenu
- **Titres Descriptifs** : Utilisez des titres clairs
- **Tags Pertinents** : Aidez à la découverte
- **Descriptions Détaillées** : Donnez du contexte
- **Qualité Audio** : Privilégiez la qualité

### Optimisation des Revenus
- **Mix de Contenu** : Gratuit et premium
- **Prix Compétitifs** : Étudiez le marché
- **Promotion** : Partagez vos liens
- **Engagement** : Interagissez avec les fans

### Analytics
- **Suivi Régulier** : Consultez vos stats
- **Analyse des Tendances** : Identifiez les patterns
- **Optimisation** : Ajustez votre stratégie
- **Objectifs** : Fixez-vous des buts

## 🔮 Fonctionnalités Futures

### Planifiées
- **Playlists** : Création de playlists
- **Collaborations** : Duos et features
- **Événements** : Concerts et lives
- **Merchandising** : Vente de produits

### En Développement
- **API Mobile** : Application mobile
- **Intégration Social** : Partage automatique
- **IA Recommandations** : Suggestions intelligentes
- **Paiements Crypto** : Support des cryptomonnaies

---

## 📞 Support

Pour toute question ou problème :
1. Consultez ce guide
2. Vérifiez la page de connectivité
3. Contactez l'équipe technique

**Bonne création artistique ! 🎵**

