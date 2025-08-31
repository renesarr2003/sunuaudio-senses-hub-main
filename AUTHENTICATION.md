# Système d'Authentification SunuAudio

## Vue d'ensemble

Le système d'authentification de SunuAudio est conçu pour gérer l'authentification des utilisateurs de manière sécurisée et intuitive. Il utilise un contexte React pour gérer l'état global de l'authentification et un service dédié pour les appels API.

## Fonctionnalités

### ✅ Implémentées
- **Connexion/Inscription** : Interface bilingue (Français/Wolof)
- **Protection des routes** : Routes protégées avec redirection automatique
- **Gestion des tokens** : Stockage sécurisé des tokens JWT
- **Persistance de session** : Maintien de la connexion après rechargement
- **Gestion des rôles** : Support des rôles utilisateur, artiste et admin
- **Interface utilisateur** : Design moderne avec feedback visuel
- **Déconnexion** : Bouton de déconnexion dans le header

### 🔄 En cours de développement
- Validation des formulaires avancée
- Récupération de mot de passe
- Authentification à deux facteurs
- Intégration avec un vrai backend

## Architecture

### Composants principaux

1. **AuthContext** (`src/contexts/AuthContext.tsx`)
   - Gère l'état global de l'authentification
   - Fournit les méthodes de connexion, inscription et déconnexion
   - Persiste les données utilisateur

2. **AuthPage** (`src/pages/AuthPage.tsx`)
   - Interface de connexion et d'inscription
   - Support bilingue (Français/Wolof)
   - Validation des formulaires

3. **ProtectedRoute** (`src/components/ProtectedRoute.tsx`)
   - Protège les routes nécessitant une authentification
   - Redirection automatique vers la page de connexion
   - Support de la vérification des rôles

4. **AuthService** (`src/services/authService.ts`)
   - Gère les appels API d'authentification
   - Simulation d'API pour le développement
   - Prêt pour l'intégration avec un vrai backend

### Structure des données

```typescript
interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: 'user' | 'artist' | 'admin';
}
```

## Utilisation

### Connexion d'un utilisateur

```typescript
import { useAuth } from '@/contexts/AuthContext';

const { login } = useAuth();

const handleLogin = async (email: string, password: string) => {
  const success = await login(email, password);
  if (success) {
    // Redirection ou action après connexion
  }
};
```

### Protection d'une route

```typescript
import ProtectedRoute from '@/components/ProtectedRoute';

<Route 
  path="/protected" 
  element={
    <ProtectedRoute>
      <ProtectedComponent />
    </ProtectedRoute>
  } 
/>
```

### Protection avec vérification de rôle

```typescript
<Route 
  path="/admin" 
  element={
    <ProtectedRoute roles={['admin']}>
      <AdminComponent />
    </ProtectedRoute>
  } 
/>
```

## Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine du projet :

```env
VITE_API_URL=http://localhost:3000/api
```

### Intégration avec un backend

Pour intégrer avec un vrai backend, modifiez le fichier `src/services/authService.ts` :

1. Remplacez les méthodes `simulateApiCall` par de vrais appels fetch
2. Adaptez les endpoints selon votre API
3. Gérer les erreurs réseau et les timeouts

Exemple d'intégration :

```typescript
async login(credentials: LoginCredentials): Promise<AuthResponse> {
  const response = await fetch(`${this.baseURL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Erreur de connexion');
  }

  return response.json();
}
```

## Sécurité

### Bonnes pratiques implémentées

- ✅ Stockage sécurisé des tokens dans localStorage
- ✅ Validation côté client des formulaires
- ✅ Protection des routes sensibles
- ✅ Gestion des erreurs d'authentification
- ✅ Nettoyage automatique des données lors de la déconnexion

### Recommandations pour la production

- 🔒 Utiliser HTTPS pour toutes les communications
- 🔒 Implémenter la validation côté serveur
- 🔒 Ajouter la protection CSRF
- 🔒 Limiter les tentatives de connexion
- 🔒 Implémenter l'expiration des tokens
- 🔒 Ajouter la journalisation des événements d'authentification

## Tests

### Comptes de démonstration

Pour tester l'application :

**Connexion :**
- Email: `demo@sunuaudio.com`
- Mot de passe: `password`

**Inscription :**
- Utilisez n'importe quelles données valides
- L'inscription simule la création d'un compte

## Support

Pour toute question ou problème avec le système d'authentification, consultez :

1. Les logs de la console du navigateur
2. La documentation des composants
3. Les tests unitaires (à implémenter)

## Évolutions futures

- [ ] Intégration avec Firebase Auth
- [ ] Support de l'authentification sociale (Google, Facebook)
- [ ] Système de permissions granulaire
- [ ] Audit trail des connexions
- [ ] Support de l'authentification multi-appareils 