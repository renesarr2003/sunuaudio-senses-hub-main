# 🎨 Guide Frontend - Consommation des APIs SunuAudio

## 🚀 **Configuration Rapide**

### **1. Variables d'Environnement**
Créez un fichier `.env` dans le dossier racine :
```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=SunuAudio
VITE_DEBUG=true
```

### **2. Configuration Axios**
```typescript
// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10000,
});

// Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expiré, essayer de le rafraîchir
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          const response = await api.post('/token/refresh/', {
            refresh: refreshToken,
          });
          localStorage.setItem('access_token', response.data.access);
          // Retenter la requête originale
          return api.request(error.config);
        } catch (refreshError) {
          // Refresh échoué, déconnecter l'utilisateur
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/auth';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
```

---

## 🔐 **Authentification**

### **Service d'Authentification**
```typescript
// src/services/authService.ts
import api from '../lib/api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  phone: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    phone: string;
    role: 'user' | 'artist' | 'admin';
  };
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post('/token/', credentials);
    const data = response.data;
    
    // Stocker les tokens
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    return data;
  }

  async register(userData: RegisterData): Promise<AuthResponse> {
    const response = await api.post('/users/register/', userData);
    const data = response.data;
    
    // Stocker les tokens
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('user', JSON.stringify(data.user));
    
    return data;
  }

  async logout(): Promise<void> {
    try {
      await api.post('/token/logout/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      // Nettoyer le localStorage
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token');
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();
```

### **Hook React pour l'Authentification**
```typescript
// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import authService, { LoginCredentials, RegisterData } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState(authService.getUser());
  const [isAuthenticated, setIsAuthenticated] = useState(authService.isAuthenticated());
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const response = await authService.login({ email, password });
      setUser(response.user);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    setLoading(true);
    try {
      const response = await authService.register(userData);
      setUser(response.user);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  return {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
  };
};
```

---

## 🎵 **Gestion des Audios**

### **Service Audio**
```typescript
// src/services/audioService.ts
import api from '../lib/api';

export interface AudioTrack {
  id: string;
  title: string;
  description: string;
  artist: {
    id: string;
    fullName: string;
  };
  audio_file: string;
  is_premium: boolean;
  price: number;
  genre: string;
  duration: number;
  listen_count: number;
  created_at: string;
}

class AudioService {
  async getAudios(): Promise<AudioTrack[]> {
    const response = await api.get('/audio/');
    return response.data.results || response.data;
  }

  async getAudio(id: string): Promise<AudioTrack> {
    const response = await api.get(`/audio/${id}/`);
    return response.data;
  }

  async createAudio(formData: FormData): Promise<AudioTrack> {
    const response = await api.post('/audio/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async updateAudio(id: string, data: Partial<AudioTrack>): Promise<AudioTrack> {
    const response = await api.put(`/audio/${id}/`, data);
    return response.data;
  }

  async deleteAudio(id: string): Promise<void> {
    await api.delete(`/audio/${id}/`);
  }

  async searchAudios(query: string): Promise<AudioTrack[]> {
    const response = await api.get('/audio/', {
      params: { search: query },
    });
    return response.data.results || response.data;
  }
}

export default new AudioService();
```

### **Hook React pour les Audios**
```typescript
// src/hooks/useAudios.ts
import { useState, useEffect } from 'react';
import audioService, { AudioTrack } from '../services/audioService';

export const useAudios = () => {
  const [audios, setAudios] = useState<AudioTrack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAudios = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await audioService.getAudios();
      setAudios(data);
    } catch (err) {
      setError('Erreur lors du chargement des audios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const searchAudios = async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await audioService.searchAudios(query);
      setAudios(data);
    } catch (err) {
      setError('Erreur lors de la recherche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAudios();
  }, []);

  return {
    audios,
    loading,
    error,
    fetchAudios,
    searchAudios,
  };
};
```

---

## 💳 **Gestion des Paiements**

### **Service Paiement**
```typescript
// src/services/paymentService.ts
import api from '../lib/api';

export interface Payment {
  id: string;
  user: {
    id: string;
    email: string;
  };
  audio_track: {
    id: string;
    title: string;
  };
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  payment_method: string;
  created_at: string;
}

class PaymentService {
  async getPayments(): Promise<Payment[]> {
    const response = await api.get('/payments/');
    return response.data.results || response.data;
  }

  async createPayment(data: {
    audio_track: string;
    amount: number;
    payment_method: string;
  }): Promise<Payment> {
    const response = await api.post('/payments/', data);
    return response.data;
  }

  async updatePaymentStatus(id: string, status: string): Promise<Payment> {
    const response = await api.patch(`/payments/${id}/`, { status });
    return response.data;
  }
}

export default new PaymentService();
```

---

## 📋 **Gestion des Playlists**

### **Service Playlist**
```typescript
// src/services/playlistService.ts
import api from '../lib/api';

export interface Playlist {
  id: string;
  name: string;
  description: string;
  user: {
    id: string;
    fullName: string;
  };
  is_public: boolean;
  audios: AudioTrack[];
  created_at: string;
}

class PlaylistService {
  async getPlaylists(): Promise<Playlist[]> {
    const response = await api.get('/playlists/');
    return response.data.results || response.data;
  }

  async createPlaylist(data: {
    name: string;
    description: string;
    is_public: boolean;
  }): Promise<Playlist> {
    const response = await api.post('/playlists/', data);
    return response.data;
  }

  async addAudioToPlaylist(playlistId: string, audioId: string): Promise<void> {
    await api.post(`/playlists/${playlistId}/add_audio/`, {
      audio_id: audioId,
    });
  }

  async removeAudioFromPlaylist(playlistId: string, audioId: string): Promise<void> {
    await api.delete(`/playlists/${playlistId}/remove_audio/${audioId}/`);
  }
}

export default new PlaylistService();
```

---

## 🎤 **Gestion des Artistes**

### **Service Artiste**
```typescript
// src/services/artistService.ts
import api from '../lib/api';

export interface Artist {
  id: string;
  user: {
    id: string;
    email: string;
    fullName: string;
  };
  bio: string;
  genre: string;
  followers_count: number;
  audios_count: number;
}

class ArtistService {
  async getArtists(): Promise<Artist[]> {
    const response = await api.get('/artists/');
    return response.data.results || response.data;
  }

  async getArtist(id: string): Promise<Artist> {
    const response = await api.get(`/artists/${id}/`);
    return response.data;
  }

  async followArtist(artistId: string): Promise<void> {
    await api.post(`/artists/${artistId}/follow/`);
  }

  async unfollowArtist(artistId: string): Promise<void> {
    await api.delete(`/artists/${artistId}/follow/`);
  }
}

export default new ArtistService();
```

---

## 📊 **Analytics**

### **Service Analytics**
```typescript
// src/services/analyticsService.ts
import api from '../lib/api';

export interface UserStats {
  total_users: number;
  active_users: number;
  new_users_this_month: number;
}

export interface AudioStats {
  total_audios: number;
  total_listens: number;
  popular_genres: string[];
}

class AnalyticsService {
  async getUserStats(): Promise<UserStats> {
    const response = await api.get('/analytics/user-stats/');
    return response.data;
  }

  async getAudioStats(): Promise<AudioStats> {
    const response = await api.get('/analytics/audio-stats/');
    return response.data;
  }
}

export default new AnalyticsService();
```

---

## 🎯 **Exemples d'Utilisation dans les Composants**

### **Composant de Connexion**
```typescript
// src/components/LoginForm.tsx
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      // Rediriger vers le dashboard
      window.location.href = '/dashboard';
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>
    </form>
  );
};
```

### **Composant de Liste d'Audios**
```typescript
// src/components/AudioList.tsx
import React from 'react';
import { useAudios } from '../hooks/useAudios';

export const AudioList: React.FC = () => {
  const { audios, loading, error, searchAudios } = useAudios();

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher des audios..."
        onChange={(e) => searchAudios(e.target.value)}
      />
      <div className="audio-grid">
        {audios.map((audio) => (
          <div key={audio.id} className="audio-card">
            <h3>{audio.title}</h3>
            <p>{audio.description}</p>
            <p>Artiste: {audio.artist.fullName}</p>
            <p>Genre: {audio.genre}</p>
            <audio controls src={audio.audio_file} />
          </div>
        ))}
      </div>
    </div>
  );
};
```

---

## 🛠️ **Gestion des Erreurs**

### **Composant d'Erreur**
```typescript
// src/components/ErrorBoundary.tsx
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Erreur capturée:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Une erreur s'est produite</h2>
          <p>Veuillez rafraîchir la page ou contacter le support.</p>
          <button onClick={() => window.location.reload()}>
            Rafraîchir la page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

---

## 🎨 **Types TypeScript**

### **Types Globaux**
```typescript
// src/types/api.ts
export interface ApiResponse<T> {
  results?: T[];
  count?: number;
  next?: string;
  previous?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface PaginationParams {
  page?: number;
  page_size?: number;
  search?: string;
  ordering?: string;
}
```

---

## 📱 **Responsive Design**

### **Hooks pour le Responsive**
```typescript
// src/hooks/useResponsive.ts
import { useState, useEffect } from 'react';

export const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      setIsDesktop(width >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return { isMobile, isTablet, isDesktop };
};
```

---

## 🚀 **Optimisations**

### **1. Mise en Cache**
```typescript
// src/utils/cache.ts
class Cache {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private ttl = 5 * 60 * 1000; // 5 minutes

  set(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  get(key: string): any | null {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  clear(): void {
    this.cache.clear();
  }
}

export const cache = new Cache();
```

### **2. Debounce pour la Recherche**
```typescript
// src/utils/debounce.ts
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
```

---

## 📚 **Ressources Utiles**

- **Documentation Swagger :** http://localhost:8000/api/docs/
- **GitHub Repository :** [SunuAudio Frontend](https://github.com/sunuaudio/frontend)
- **Documentation React :** https://reactjs.org/docs/
- **Documentation TypeScript :** https://www.typescriptlang.org/docs/ 