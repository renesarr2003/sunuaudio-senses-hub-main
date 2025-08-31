import { apiClient } from './apiClient';

export interface ConnectivityStatus {
  frontend: boolean;
  backend: boolean;
  auth: boolean;
  audio: boolean;
  payments: boolean;
  error?: string;
}

class ConnectivityTestService {
  private baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  // Test de connectivité générale
  async testConnectivity(): Promise<ConnectivityStatus> {
    const status: ConnectivityStatus = {
      frontend: true,
      backend: false,
      auth: false,
      audio: false,
      payments: false
    };

    try {
      // Test 1: Vérifier si le backend répond
      console.log('🔍 Test de connectivité backend...');
      const response = await fetch(`${this.baseURL}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        status.backend = true;
        console.log('✅ Backend accessible');
      } else {
        console.log('❌ Backend non accessible:', response.status);
        status.error = `Backend non accessible (${response.status})`;
      }
    } catch (error) {
      console.log('❌ Erreur de connexion au backend:', error);
      status.error = 'Impossible de se connecter au backend';
    }

    // Test 2: Vérifier l'authentification
    if (status.backend) {
      try {
        console.log('🔍 Test de l\'API d\'authentification...');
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
          // Ces codes d'erreur indiquent que l'API fonctionne mais les credentials sont invalides
          status.auth = true;
          console.log('✅ API d\'authentification accessible');
        } else if (authResponse.ok) {
          status.auth = true;
          console.log('✅ API d\'authentification accessible');
        } else {
          console.log('❌ API d\'authentification non accessible:', authResponse.status);
        }
      } catch (error) {
        console.log('❌ Erreur API d\'authentification:', error);
      }
    }

    // Test 3: Vérifier l'API audio
    if (status.backend) {
      try {
        console.log('🔍 Test de l\'API audio...');
        const audioResponse = await fetch(`${this.baseURL}/audio/`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (audioResponse.ok) {
          status.audio = true;
          console.log('✅ API audio accessible');
        } else {
          console.log('❌ API audio non accessible:', audioResponse.status);
        }
      } catch (error) {
        console.log('❌ Erreur API audio:', error);
      }
    }

    // Test 4: Vérifier l'API des paiements
    if (status.backend) {
      try {
        console.log('🔍 Test de l\'API des paiements...');
        const paymentsResponse = await fetch(`${this.baseURL}/payments/`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (paymentsResponse.status === 401) {
          // 401 indique que l'API fonctionne mais nécessite une authentification
          status.payments = true;
          console.log('✅ API des paiements accessible (nécessite auth)');
        } else if (paymentsResponse.ok) {
          status.payments = true;
          console.log('✅ API des paiements accessible');
        } else {
          console.log('❌ API des paiements non accessible:', paymentsResponse.status);
        }
      } catch (error) {
        console.log('❌ Erreur API des paiements:', error);
      }
    }

    return status;
  }

  // Test avec axios
  async testWithAxios(): Promise<ConnectivityStatus> {
    const status: ConnectivityStatus = {
      frontend: true,
      backend: false,
      auth: false,
      audio: false,
      payments: false
    };

    try {
      console.log('🔍 Test avec axios...');
      
      // Test de base
      const response = await apiClient.get('/');
      status.backend = true;
      console.log('✅ Backend accessible via axios');

      // Test des endpoints spécifiques
      try {
        await apiClient.get('/audio/');
        status.audio = true;
        console.log('✅ API audio accessible via axios');
      } catch (error: any) {
        if (error.response?.status === 401) {
          status.audio = true;
          console.log('✅ API audio accessible (nécessite auth)');
        } else {
          console.log('❌ API audio non accessible via axios:', error.response?.status);
        }
      }

      try {
        await apiClient.get('/payments/');
        status.payments = true;
        console.log('✅ API des paiements accessible via axios');
      } catch (error: any) {
        if (error.response?.status === 401) {
          status.payments = true;
          console.log('✅ API des paiements accessible (nécessite auth)');
        } else {
          console.log('❌ API des paiements non accessible via axios:', error.response?.status);
        }
      }

    } catch (error: any) {
      console.log('❌ Erreur axios:', error.message);
      status.error = error.message;
    }

    return status;
  }

  // Test complet
  async runFullTest(): Promise<ConnectivityStatus> {
    console.log('🚀 Démarrage du test de connectivité complet...');
    
    const fetchStatus = await this.testConnectivity();
    console.log('📊 Résultats fetch:', fetchStatus);
    
    const axiosStatus = await this.testWithAxios();
    console.log('📊 Résultats axios:', axiosStatus);
    
    // Combiner les résultats
    const combinedStatus: ConnectivityStatus = {
      frontend: true,
      backend: fetchStatus.backend || axiosStatus.backend,
      auth: fetchStatus.auth || axiosStatus.auth,
      audio: fetchStatus.audio || axiosStatus.audio,
      payments: fetchStatus.payments || axiosStatus.payments,
      error: fetchStatus.error || axiosStatus.error
    };

    console.log('📊 Résultats combinés:', combinedStatus);
    return combinedStatus;
  }
}

export const connectivityTestService = new ConnectivityTestService(); 