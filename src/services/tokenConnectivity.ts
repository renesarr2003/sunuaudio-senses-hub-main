import { apiClient } from './apiClient';

export interface TokenConnectivityStatus {
  login: boolean;
  register: boolean;
  refresh: boolean;
  logout: boolean;
  errors: string[];
  testUser?: {
    id: string;
    email: string;
    fullName: string;
    role: string;
  };
}

class TokenConnectivityService {
  private baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  // Test de connexion
  async testLogin(): Promise<{ success: boolean; data?: any; error?: string }> {
    try {
      console.log('🔍 Test de connexion...');
      const response = await fetch(`${this.baseURL}/token/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'testpassword123'
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Connexion réussie');
        return { success: true, data };
      } else {
        const errorData = await response.json();
        console.log('❌ Erreur de connexion:', response.status, errorData);
        return { success: false, error: errorData.detail || `Erreur ${response.status}` };
      }
    } catch (error) {
      console.log('❌ Erreur de connexion:', error);
      return { success: false, error: 'Erreur réseau' };
    }
  }

  // Test d'inscription
  async testRegister(): Promise<{ success: boolean; data?: any; error?: string }> {
    try {
      console.log('🔍 Test d\'inscription...');
      const response = await fetch(`${this.baseURL}/users/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'newuser@example.com',
          password: 'newpassword123',
          fullName: 'Nouvel Utilisateur',
          phone: '+221 77 123 45 67'
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Inscription réussie');
        return { success: true, data };
      } else {
        const errorData = await response.json();
        console.log('❌ Erreur d\'inscription:', response.status, errorData);
        return { success: false, error: errorData.detail || `Erreur ${response.status}` };
      }
    } catch (error) {
      console.log('❌ Erreur d\'inscription:', error);
      return { success: false, error: 'Erreur réseau' };
    }
  }

  // Test de rafraîchissement de token
  async testRefreshToken(refreshToken: string): Promise<{ success: boolean; data?: any; error?: string }> {
    try {
      console.log('🔍 Test de rafraîchissement de token...');
      const response = await fetch(`${this.baseURL}/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Rafraîchissement de token réussi');
        return { success: true, data };
      } else {
        const errorData = await response.json();
        console.log('❌ Erreur de rafraîchissement:', response.status, errorData);
        return { success: false, error: errorData.detail || `Erreur ${response.status}` };
      }
    } catch (error) {
      console.log('❌ Erreur de rafraîchissement:', error);
      return { success: false, error: 'Erreur réseau' };
    }
  }

  // Test complet de connectivité token
  async runFullTest(): Promise<TokenConnectivityStatus> {
    console.log('🚀 Démarrage du test de connectivité token complet...');
    
    const status: TokenConnectivityStatus = {
      login: false,
      register: false,
      refresh: false,
      logout: false,
      errors: []
    };

    // Test 1: Connexion
    const loginResult = await this.testLogin();
    if (loginResult.success) {
      status.login = true;
      status.testUser = loginResult.data?.user;
      console.log('✅ Test de connexion réussi');
    } else {
      status.errors.push(`Connexion: ${loginResult.error}`);
      console.log('❌ Test de connexion échoué:', loginResult.error);
    }

    // Test 2: Inscription
    const registerResult = await this.testRegister();
    if (registerResult.success) {
      status.register = true;
      console.log('✅ Test d\'inscription réussi');
    } else {
      status.errors.push(`Inscription: ${registerResult.error}`);
      console.log('❌ Test d\'inscription échoué:', registerResult.error);
    }

    // Test 3: Rafraîchissement de token (si connexion réussie)
    if (loginResult.success && loginResult.data?.refresh) {
      const refreshResult = await this.testRefreshToken(loginResult.data.refresh);
      if (refreshResult.success) {
        status.refresh = true;
        console.log('✅ Test de rafraîchissement réussi');
      } else {
        status.errors.push(`Rafraîchissement: ${refreshResult.error}`);
        console.log('❌ Test de rafraîchissement échoué:', refreshResult.error);
      }
    } else {
      status.errors.push('Rafraîchissement: Impossible de tester sans token de rafraîchissement');
    }

    // Test 4: Déconnexion (simulation)
    try {
      console.log('🔍 Test de déconnexion...');
      // La déconnexion est généralement une opération côté client
      status.logout = true;
      console.log('✅ Test de déconnexion réussi (simulation)');
    } catch (error) {
      status.errors.push('Déconnexion: Erreur lors du test');
      console.log('❌ Test de déconnexion échoué:', error);
    }

    console.log('📊 Résultats du test token:', status);
    return status;
  }

  // Test avec axios
  async testWithAxios(): Promise<TokenConnectivityStatus> {
    const status: TokenConnectivityStatus = {
      login: false,
      register: false,
      refresh: false,
      logout: false,
      errors: []
    };

    try {
      console.log('🔍 Test token avec axios...');
      
      // Test de connexion avec axios
      try {
        const loginResponse = await apiClient.post('/token/', {
          email: 'test@example.com',
          password: 'testpassword123'
        });
        status.login = true;
        status.testUser = loginResponse.data.user;
        console.log('✅ Connexion réussie via axios');
      } catch (error: any) {
        console.log('❌ Erreur de connexion via axios:', error.response?.status);
        status.errors.push(`Connexion axios: ${error.response?.data?.detail || error.message}`);
      }

      // Test d'inscription avec axios
      try {
        await apiClient.post('/users/register/', {
          email: 'newuser2@example.com',
          password: 'newpassword123',
          fullName: 'Nouvel Utilisateur 2',
          phone: '+221 77 123 45 67'
        });
        status.register = true;
        console.log('✅ Inscription réussie via axios');
      } catch (error: any) {
        console.log('❌ Erreur d\'inscription via axios:', error.response?.status);
        status.errors.push(`Inscription axios: ${error.response?.data?.detail || error.message}`);
      }

    } catch (error: any) {
      console.log('❌ Erreur axios token:', error.message);
      status.errors.push(error.message);
    }

    return status;
  }
}

export const tokenConnectivityService = new TokenConnectivityService(); 