import { apiClient } from './apiClient';

export interface CatalogConnectivityStatus {
  audio: boolean;
  payments: boolean;
  purchases: boolean;
  auth: boolean;
  errors: string[];
  audioData: any[];
}

class CatalogConnectivityService {
  private baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  // Test de connectivité pour la page catalogue
  async testCatalogConnectivity(): Promise<CatalogConnectivityStatus> {
    const status: CatalogConnectivityStatus = {
      audio: false,
      payments: false,
      purchases: false,
      auth: false,
      errors: [],
      audioData: []
    };

    try {
      console.log('🔍 Test de connectivité catalogue...');

      // Test 1: Endpoint audio
      try {
        console.log('🔍 Test endpoint audio...');
        const audioResponse = await fetch(`${this.baseURL}/audio/`);
        
        if (audioResponse.ok) {
          status.audio = true;
          const audioData = await audioResponse.json();
          status.audioData = audioData.results || [];
          console.log('✅ Endpoint audio accessible');
        } else {
          status.errors.push(`Endpoint audio non accessible (${audioResponse.status})`);
          console.log('❌ Endpoint audio non accessible:', audioResponse.status);
        }
      } catch (error) {
        status.errors.push('Erreur endpoint audio');
        console.log('❌ Erreur endpoint audio:', error);
      }

      // Test 2: Endpoint payments (nécessite auth)
      try {
        console.log('🔍 Test endpoint payments...');
        const paymentsResponse = await fetch(`${this.baseURL}/payments/`);
        
        if (paymentsResponse.status === 401) {
          status.payments = true;
          console.log('✅ Endpoint payments accessible (nécessite auth)');
        } else if (paymentsResponse.ok) {
          status.payments = true;
          console.log('✅ Endpoint payments accessible');
        } else {
          status.errors.push(`Endpoint payments non accessible (${paymentsResponse.status})`);
          console.log('❌ Endpoint payments non accessible:', paymentsResponse.status);
        }
      } catch (error) {
        status.errors.push('Erreur endpoint payments');
        console.log('❌ Erreur endpoint payments:', error);
      }

      // Test 3: Endpoint purchases (nécessite auth)
      try {
        console.log('🔍 Test endpoint purchases...');
        const purchasesResponse = await fetch(`${this.baseURL}/purchases/`);
        
        if (purchasesResponse.status === 401) {
          status.purchases = true;
          console.log('✅ Endpoint purchases accessible (nécessite auth)');
        } else if (purchasesResponse.ok) {
          status.purchases = true;
          console.log('✅ Endpoint purchases accessible');
        } else {
          status.errors.push(`Endpoint purchases non accessible (${purchasesResponse.status})`);
          console.log('❌ Endpoint purchases non accessible:', purchasesResponse.status);
        }
      } catch (error) {
        status.errors.push('Erreur endpoint purchases');
        console.log('❌ Erreur endpoint purchases:', error);
      }

      // Test 4: Endpoint auth
      try {
        console.log('🔍 Test endpoint auth...');
        const authResponse = await fetch(`${this.baseURL}/token/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'test@example.com',
            password: 'testpassword'
          })
        });

        if (authResponse.status === 400 || authResponse.status === 401) {
          status.auth = true;
          console.log('✅ Endpoint auth accessible');
        } else if (authResponse.ok) {
          status.auth = true;
          console.log('✅ Endpoint auth accessible');
        } else {
          status.errors.push(`Endpoint auth non accessible (${authResponse.status})`);
          console.log('❌ Endpoint auth non accessible:', authResponse.status);
        }
      } catch (error) {
        status.errors.push('Erreur endpoint auth');
        console.log('❌ Erreur endpoint auth:', error);
      }

    } catch (error) {
      status.errors.push('Erreur générale de connectivité');
      console.log('❌ Erreur générale:', error);
    }

    return status;
  }

  // Test avec axios
  async testWithAxios(): Promise<CatalogConnectivityStatus> {
    const status: CatalogConnectivityStatus = {
      audio: false,
      payments: false,
      purchases: false,
      auth: false,
      errors: [],
      audioData: []
    };

    try {
      console.log('🔍 Test catalogue avec axios...');
      
      // Test audio
      try {
        const audioResponse = await apiClient.get('/audio/');
        status.audio = true;
        status.audioData = audioResponse.data.results || [];
        console.log('✅ Endpoint audio accessible via axios');
      } catch (error: any) {
        console.log('❌ Endpoint audio non accessible via axios:', error.response?.status);
      }

      // Test payments
      try {
        await apiClient.get('/payments/');
        status.payments = true;
        console.log('✅ Endpoint payments accessible via axios');
      } catch (error: any) {
        if (error.response?.status === 401) {
          status.payments = true;
          console.log('✅ Endpoint payments accessible (nécessite auth)');
        } else {
          console.log('❌ Endpoint payments non accessible via axios:', error.response?.status);
        }
      }

      // Test purchases
      try {
        await apiClient.get('/purchases/');
        status.purchases = true;
        console.log('✅ Endpoint purchases accessible via axios');
      } catch (error: any) {
        if (error.response?.status === 401) {
          status.purchases = true;
          console.log('✅ Endpoint purchases accessible (nécessite auth)');
        } else {
          console.log('❌ Endpoint purchases non accessible via axios:', error.response?.status);
        }
      }

    } catch (error: any) {
      console.log('❌ Erreur axios catalogue:', error.message);
      status.errors.push(error.message);
    }

    return status;
  }

  // Test complet
  async runFullTest(): Promise<CatalogConnectivityStatus> {
    console.log('🚀 Démarrage du test de connectivité catalogue complet...');
    
    const fetchStatus = await this.testCatalogConnectivity();
    console.log('📊 Résultats fetch catalogue:', fetchStatus);
    
    const axiosStatus = await this.testWithAxios();
    console.log('📊 Résultats axios catalogue:', axiosStatus);
    
    // Combiner les résultats
    const combinedStatus: CatalogConnectivityStatus = {
      audio: fetchStatus.audio || axiosStatus.audio,
      payments: fetchStatus.payments || axiosStatus.payments,
      purchases: fetchStatus.purchases || axiosStatus.purchases,
      auth: fetchStatus.auth || axiosStatus.auth,
      errors: [...fetchStatus.errors, ...axiosStatus.errors],
      audioData: fetchStatus.audioData.length > 0 ? fetchStatus.audioData : axiosStatus.audioData
    };

    console.log('📊 Résultats combinés catalogue:', combinedStatus);
    return combinedStatus;
  }
}

export const catalogConnectivityService = new CatalogConnectivityService(); 