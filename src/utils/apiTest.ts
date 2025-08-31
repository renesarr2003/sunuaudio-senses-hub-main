import { apiClient } from '../services/apiClient';

export interface ApiTestResult {
  endpoint: string;
  success: boolean;
  status?: number;
  message: string;
  data?: any;
}

export class ApiTester {
  private baseUrl = 'http://localhost:8000';

  async testAllEndpoints(): Promise<ApiTestResult[]> {
    const endpoints = [
      '/audio/',
      '/audio/my_audios/',
      '/videos/',
      '/videos/my_videos/',
      '/analytics/',
      '/analytics/artist/analytics/',
      '/analytics/artist/revenue/',
      '/users/',
      '/auth/',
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
          message: `OK - Status: ${response.status}`,
          data: response.data
        });
        
        console.log(`✅ ${endpoint} - OK`);
      } catch (error: any) {
        const status = error.response?.status || 'No response';
        const message = error.response?.statusText || error.message;
        
        results.push({
          endpoint,
          success: false,
          status: error.response?.status,
          message: `Erreur ${status}: ${message}`
        });
        
        console.log(`❌ ${endpoint} - Erreur ${status}: ${message}`);
      }
    }

    return results;
  }

  async testBackendHealth(): Promise<ApiTestResult> {
    try {
      const response = await fetch(`${this.baseUrl}/health/`);
      
      if (response.ok) {
        return {
          endpoint: '/health/',
          success: true,
          status: response.status,
          message: 'Backend accessible'
        };
      } else {
        return {
          endpoint: '/health/',
          success: false,
          status: response.status,
          message: `Backend accessible mais erreur ${response.status}`
        };
      }
    } catch (error: any) {
      return {
        endpoint: '/health/',
        success: false,
        message: `Backend non accessible: ${error.message}`
      };
    }
  }

  async generateReport(): Promise<string> {
    console.log('🔍 Début du test de connectivité API...');
    
    const healthCheck = await this.testBackendHealth();
    const endpointTests = await this.testAllEndpoints();
    
    let report = `
# Rapport de Test API - SunuAudio

## 🔍 Test de Connectivité Backend
- **Endpoint**: ${healthCheck.endpoint}
- **Statut**: ${healthCheck.success ? '✅ OK' : '❌ ÉCHEC'}
- **Message**: ${healthCheck.message}

## 📊 Test des Endpoints

`;

    const workingEndpoints = endpointTests.filter(test => test.success);
    const failingEndpoints = endpointTests.filter(test => !test.success);

    report += `### ✅ Endpoints Fonctionnels (${workingEndpoints.length}/${endpointTests.length})
`;
    workingEndpoints.forEach(test => {
      report += `- **${test.endpoint}** - Status: ${test.status}\n`;
    });

    report += `
### ❌ Endpoints Manquants/Erreurs (${failingEndpoints.length}/${endpointTests.length})
`;
    failingEndpoints.forEach(test => {
      report += `- **${test.endpoint}** - ${test.message}\n`;
    });

    report += `
## 🛠️ Recommandations

`;

    if (!healthCheck.success) {
      report += `1. **Démarrer le backend Django** : \`python manage.py runserver\`\n`;
    }

    if (failingEndpoints.length > 0) {
      report += `2. **Vérifier les URLs dans urls.py** du backend\n`;
      report += `3. **Créer les vues manquantes** dans views.py\n`;
      report += `4. **Vérifier les migrations** : \`python manage.py makemigrations && python manage.py migrate\`\n`;
    }

    report += `
## 📝 Actions Requises

1. **Backend Django** doit être démarré sur http://localhost:8000
2. **CORS** doit être configuré pour permettre les requêtes depuis le frontend
3. **Authentification** doit être configurée pour les endpoints protégés
4. **Migrations** doivent être appliquées pour créer les tables nécessaires

---
*Généré automatiquement le ${new Date().toLocaleString('fr-FR')}*
`;

    console.log('📋 Rapport généré');
    return report;
  }
}

export const apiTester = new ApiTester();
