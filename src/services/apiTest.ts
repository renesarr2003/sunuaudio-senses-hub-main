import { apiClient } from './apiClient';

export interface ApiTestResult {
  endpoint: string;
  success: boolean;
  status?: number;
  message: string;
  data?: any;
}

class ApiTestService {
  private baseUrl = 'http://localhost:8000/api';

  // Test de connectivité générale
  async testConnectivity(): Promise<ApiTestResult> {
    try {
      console.log('🧪 Test de connectivité générale...');
      
      const response = await fetch(`${this.baseUrl}/`);
      
      return {
        endpoint: '/',
        success: response.ok,
        status: response.status,
        message: response.ok ? 'Serveur accessible' : `Erreur ${response.status}`,
        data: response.ok ? await response.json() : null
      };
    } catch (error: any) {
      return {
        endpoint: '/',
        success: false,
        message: `Erreur de connexion: ${error.message}`,
        data: null
      };
    }
  }

  // Test des endpoints spécifiques
  async testEndpoints(): Promise<ApiTestResult[]> {
    const endpoints = [
      '/videos/my_videos/',
      '/analytics/artist/revenue/',
      '/analytics/artist/analytics/',
      '/audio/my_audios/'
    ];

    const results: ApiTestResult[] = [];

    for (const endpoint of endpoints) {
      try {
        console.log(`🧪 Test de l'endpoint: ${endpoint}`);
        
        const response = await apiClient.get(endpoint);
        
        results.push({
          endpoint,
          success: true,
          status: response.status,
          message: 'Endpoint accessible',
          data: response.data
        });
      } catch (error: any) {
        results.push({
          endpoint,
          success: false,
          status: error.response?.status,
          message: error.response?.data?.detail || error.message,
          data: null
        });
      }
    }

    return results;
  }

  // Test d'authentification
  async testAuth(): Promise<ApiTestResult> {
    try {
      const token = localStorage.getItem('access_token');
      
      if (!token) {
        return {
          endpoint: '/auth',
          success: false,
          message: 'Aucun token d\'authentification trouvé',
          data: null
        };
      }

      // Test avec un endpoint protégé
      const response = await apiClient.get('/users/profile/');
      
      return {
        endpoint: '/auth',
        success: true,
        status: response.status,
        message: 'Authentification réussie',
        data: response.data
      };
    } catch (error: any) {
      return {
        endpoint: '/auth',
        success: false,
        status: error.response?.status,
        message: error.response?.data?.detail || 'Erreur d\'authentification',
        data: null
      };
    }
  }

  // Test complet
  async runFullTest(): Promise<{
    connectivity: ApiTestResult;
    auth: ApiTestResult;
    endpoints: ApiTestResult[];
    summary: string;
  }> {
    console.log('🚀 Démarrage du test complet de l\'API...');
    
    const connectivity = await this.testConnectivity();
    const auth = await this.testAuth();
    const endpoints = await this.testEndpoints();
    
    const failedEndpoints = endpoints.filter(r => !r.success);
    const successCount = endpoints.filter(r => r.success).length;
    
    const summary = `
📊 Résumé du test API:
✅ Connectivité: ${connectivity.success ? 'OK' : 'ÉCHEC'}
🔐 Authentification: ${auth.success ? 'OK' : 'ÉCHEC'}
🌐 Endpoints testés: ${endpoints.length}
✅ Endpoints fonctionnels: ${successCount}
❌ Endpoints en échec: ${failedEndpoints.length}

${failedEndpoints.length > 0 ? '❌ Endpoints en échec:' : ''}
${failedEndpoints.map(e => `  - ${e.endpoint}: ${e.message}`).join('\n')}
    `.trim();

    console.log(summary);
    
    return {
      connectivity,
      auth,
      endpoints,
      summary
    };
  }
}

export const apiTestService = new ApiTestService();
