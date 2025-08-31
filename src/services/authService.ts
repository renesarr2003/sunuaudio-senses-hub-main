import { apiClient } from './apiClient';

// Service d'authentification pour SunuAudio
// Ce service gère les appels API d'authentification

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  password_confirm: string;
  fullName: string;
  phone: string;
  role?: 'user' | 'artist' | 'admin';
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  role: 'user' | 'artist' | 'admin';
  is_new_user?: boolean;
  date_registered?: string;
}

export interface AuthResponse {
  user: User;
  access: string;
  refresh: string;
}

class AuthService {
  private tokenKey = 'access_token';
  private refreshTokenKey = 'refresh_token';
  private userKey = 'userData';

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  getUser(): User | null {
    const userData = localStorage.getItem(this.userKey);
    return userData ? JSON.parse(userData) : null;
  }

  setAuth(token: string, refreshToken: string, user: User): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.refreshTokenKey, refreshToken);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  clearAuth(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.userKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      console.log('🔐 Tentative de connexion pour:', credentials.email);

      const response = await apiClient.post('/auth/login/', {
        username: credentials.email,
        password: credentials.password
      });

      console.log('✅ Connexion réussie pour:', credentials.email);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur lors de la connexion:', error);
      throw error;
    }
  }

  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      console.log('📝 Tentative d\'inscription pour:', userData.email);

      if (!userData.password_confirm) {
        userData.password_confirm = userData.password;
      }

      if (!userData.role) {
        userData.role = 'user';
      }

      const payload = {
        email: userData.email,
        password: userData.password,
        password_confirm: userData.password_confirm,
        fullName: userData.fullName,
        phone: userData.phone,
        role: userData.role,
      };

      console.log("📦 Données envoyées à l'API:", payload);

      const response = await apiClient.post('/users/register/', payload);

      console.log('✅ Inscription réussie pour:', userData.email);
      console.log('📊 Utilisateur créé avec ID:', response.data.user.id);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de l\'inscription:', error);
      
      if (error.response?.data?.message?.includes('email existe déjà')) {
        throw new Error('Un utilisateur avec cet email existe déjà. Veuillez utiliser un autre email ou vous connecter.');
      }
      if (error.response?.data?.details?.email) {
        throw new Error(`Erreur d'email: ${error.response.data.details.email[0]}`);
      }
      if (error.response?.data?.details?.password) {
        throw new Error(`Erreur de mot de passe: ${error.response.data.details.password[0]}`);
      }
      if (error.response?.data?.details?.confirm_password) {
        throw new Error(`Erreur de confirmation de mot de passe: ${error.response.data.details.confirm_password[0]}`);
      }
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      console.log('🚪 Tentative de déconnexion');

      const refreshToken = this.getRefreshToken();

      // Essayer d'appeler l'endpoint de déconnexion si nous avons un token
      if (this.getToken()) {
        try {
          await apiClient.post('/token/logout/', {
            refresh: refreshToken
          });
        } catch (logoutError) {
          // Si l'endpoint de déconnexion échoue, on continue quand même
          console.log('⚠️ Endpoint de déconnexion non accessible, déconnexion locale uniquement');
        }
      }

      console.log('✅ Déconnexion réussie');
    } catch (error) {
      console.error('❌ Erreur lors de la déconnexion:', error);
    } finally {
      this.clearAuth();
    }
  }

  async refreshToken(): Promise<AuthResponse> {
    try {
      const refreshToken = this.getRefreshToken();
      if (!refreshToken) {
        throw new Error('Aucun refresh token disponible');
      }

      const response = await apiClient.post('/token/refresh/', {
        refresh: refreshToken
      });

      return response.data;
    } catch (error) {
      console.error('❌ Erreur lors du rafraîchissement du token:', error);
      throw error;
    }
  }

  async updateProfile(userData: Partial<User>): Promise<User> {
    try {
      const response = await apiClient.put('/profiles/', userData);
      return response.data;
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour du profil:', error);
      throw error;
    }
  }

  async checkBackendConnectivity(): Promise<boolean> {
    try {
      const response = await apiClient.get('/users/');
      return response.status === 200 || response.status === 401;
    } catch (error) {
      console.error('❌ Backend non accessible:', error);
      return false;
    }
  }


}

export const authService = new AuthService();
export default authService;
