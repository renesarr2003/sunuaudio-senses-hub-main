import { apiClient } from './apiClient';

export interface BackendStatus {
  isConnected: boolean;
  endpoints: {
    auth: boolean;
    users: boolean;
    audio: boolean;
    videos: boolean;
    playlists: boolean;
    artists: boolean;
    library: boolean;
  };
  errors: string[];
  version?: string;
}

class BackendConnectivityService {
  private baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  // Test de connectivité générale
  async testBackendConnection(): Promise<BackendStatus> {
    const status: BackendStatus = {
      isConnected: false,
      endpoints: {
        auth: false,
        users: false,
        audio: false,
        videos: false,
        playlists: false,
        artists: false,
        library: false
      },
      errors: []
    };

    try {
      console.log('🔍 Test de connectivité backend...');
      console.log('📍 URL de base:', this.baseURL);
      
      // Test 1: Endpoint racine
      const rootResponse = await fetch(`${this.baseURL}/`);
      console.log('📡 Réponse racine:', rootResponse.status, rootResponse.statusText);
      
      if (rootResponse.ok) {
        status.isConnected = true;
        console.log('✅ Backend accessible');
      } else {
        status.errors.push(`Backend non accessible (${rootResponse.status})`);
        console.log('❌ Backend non accessible:', rootResponse.status);
      }
    } catch (error) {
      status.errors.push('Impossible de se connecter au backend');
      console.log('❌ Erreur de connexion au backend:', error);
    }

    // Test des endpoints spécifiques
    if (status.isConnected) {
      await this.testAuthEndpoint(status);
      await this.testUsersEndpoint(status);
      await this.testAudioEndpoint(status);
      await this.testVideosEndpoint(status);
      await this.testPlaylistsEndpoint(status);
      await this.testArtistsEndpoint(status);
      await this.testLibraryEndpoint(status);
    }

    return status;
  }

  // Test endpoint d'authentification
  private async testAuthEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint auth...');
      const response = await fetch(`${this.baseURL}/token/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: 'test' })
      });

      console.log('📡 Réponse auth:', response.status, response.statusText);
      
      if (response.status === 400 || response.status === 401) {
        status.endpoints.auth = true;
        console.log('✅ Endpoint auth accessible');
      } else {
        status.errors.push(`Endpoint auth non accessible (${response.status})`);
        console.log('❌ Endpoint auth non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint auth');
      console.log('❌ Erreur endpoint auth:', error);
    }
  }

  // Test endpoint utilisateurs
  private async testUsersEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint users...');
      const response = await fetch(`${this.baseURL}/users/`);
      
      console.log('📡 Réponse users:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.users = true;
        console.log('✅ Endpoint users accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.users = true;
        console.log('✅ Endpoint users accessible');
      } else {
        status.errors.push(`Endpoint users non accessible (${response.status})`);
        console.log('❌ Endpoint users non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint users');
      console.log('❌ Erreur endpoint users:', error);
    }
  }

  // Test endpoint audio
  private async testAudioEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint audio...');
      const response = await fetch(`${this.baseURL}/audio/`);
      
      console.log('📡 Réponse audio:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.audio = true;
        console.log('✅ Endpoint audio accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.audio = true;
        console.log('✅ Endpoint audio accessible');
      } else {
        status.errors.push(`Endpoint audio non accessible (${response.status})`);
        console.log('❌ Endpoint audio non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint audio');
      console.log('❌ Erreur endpoint audio:', error);
    }
  }

  // Test endpoint vidéos
  private async testVideosEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint videos...');
      const response = await fetch(`${this.baseURL}/videos/`);
      
      console.log('📡 Réponse videos:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.videos = true;
        console.log('✅ Endpoint videos accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.videos = true;
        console.log('✅ Endpoint videos accessible');
      } else {
        status.errors.push(`Endpoint videos non accessible (${response.status})`);
        console.log('❌ Endpoint videos non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint videos');
      console.log('❌ Erreur endpoint videos:', error);
    }
  }

  // Test endpoint playlists
  private async testPlaylistsEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint playlists...');
      const response = await fetch(`${this.baseURL}/playlists/`);
      
      console.log('📡 Réponse playlists:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.playlists = true;
        console.log('✅ Endpoint playlists accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.playlists = true;
        console.log('✅ Endpoint playlists accessible');
      } else {
        status.errors.push(`Endpoint playlists non accessible (${response.status})`);
        console.log('❌ Endpoint playlists non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint playlists');
      console.log('❌ Erreur endpoint playlists:', error);
    }
  }

  // Test endpoint artistes
  private async testArtistsEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint artists...');
      const response = await fetch(`${this.baseURL}/artists/`);
      
      console.log('📡 Réponse artists:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.artists = true;
        console.log('✅ Endpoint artists accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.artists = true;
        console.log('✅ Endpoint artists accessible');
      } else {
        status.errors.push(`Endpoint artists non accessible (${response.status})`);
        console.log('❌ Endpoint artists non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint artists');
      console.log('❌ Erreur endpoint artists:', error);
    }
  }

  // Test endpoint bibliothèque
  private async testLibraryEndpoint(status: BackendStatus): Promise<void> {
    try {
      console.log('🔍 Test endpoint library...');
      const response = await fetch(`${this.baseURL}/library/`);
      
      console.log('📡 Réponse library:', response.status, response.statusText);
      
      if (response.status === 401) {
        status.endpoints.library = true;
        console.log('✅ Endpoint library accessible (nécessite auth)');
      } else if (response.ok) {
        status.endpoints.library = true;
        console.log('✅ Endpoint library accessible');
      } else {
        status.errors.push(`Endpoint library non accessible (${response.status})`);
        console.log('❌ Endpoint library non accessible:', response.status);
      }
    } catch (error) {
      status.errors.push('Erreur endpoint library');
      console.log('❌ Erreur endpoint library:', error);
    }
  }

  // Test avec axios
  async testWithAxios(): Promise<BackendStatus> {
    const status: BackendStatus = {
      isConnected: false,
      endpoints: {
        auth: false,
        users: false,
        audio: false,
        videos: false,
        playlists: false,
        artists: false,
        library: false
      },
      errors: []
    };

    try {
      console.log('🔍 Test avec axios...');
      
      // Test de base
      const response = await apiClient.get('/');
      status.isConnected = true;
      console.log('✅ Backend accessible via axios');

      // Test des endpoints spécifiques
      await this.testAxiosEndpoint('auth', '/token/', status);
      await this.testAxiosEndpoint('users', '/users/', status);
      await this.testAxiosEndpoint('audio', '/audio/', status);
      await this.testAxiosEndpoint('videos', '/videos/', status);
      await this.testAxiosEndpoint('playlists', '/playlists/', status);
      await this.testAxiosEndpoint('artists', '/artists/', status);
      await this.testAxiosEndpoint('library', '/library/', status);

    } catch (error: any) {
      console.log('❌ Erreur axios:', error.message);
      status.errors.push(error.message);
    }

    return status;
  }

  private async testAxiosEndpoint(endpointName: string, path: string, status: BackendStatus): Promise<void> {
    try {
      const response = await apiClient.get(path);
      status.endpoints[endpointName as keyof typeof status.endpoints] = true;
      console.log(`✅ Endpoint ${endpointName} accessible via axios`);
    } catch (error: any) {
      if (error.response?.status === 401) {
        status.endpoints[endpointName as keyof typeof status.endpoints] = true;
        console.log(`✅ Endpoint ${endpointName} accessible (nécessite auth)`);
      } else {
        console.log(`❌ Endpoint ${endpointName} non accessible via axios:`, error.response?.status);
      }
    }
  }

  // Test complet
  async runFullTest(): Promise<BackendStatus> {
    console.log('🚀 Démarrage du test de connectivité backend complet...');
    
    const fetchStatus = await this.testBackendConnection();
    console.log('📊 Résultats fetch:', fetchStatus);
    
    const axiosStatus = await this.testWithAxios();
    console.log('📊 Résultats axios:', axiosStatus);
    
    // Combiner les résultats
    const combinedStatus: BackendStatus = {
      isConnected: fetchStatus.isConnected || axiosStatus.isConnected,
      endpoints: {
        auth: fetchStatus.endpoints.auth || axiosStatus.endpoints.auth,
        users: fetchStatus.endpoints.users || axiosStatus.endpoints.users,
        audio: fetchStatus.endpoints.audio || axiosStatus.endpoints.audio,
        videos: fetchStatus.endpoints.videos || axiosStatus.endpoints.videos,
        playlists: fetchStatus.endpoints.playlists || axiosStatus.endpoints.playlists,
        artists: fetchStatus.endpoints.artists || axiosStatus.endpoints.artists,
        library: fetchStatus.endpoints.library || axiosStatus.endpoints.library
      },
      errors: [...fetchStatus.errors, ...axiosStatus.errors],
      version: fetchStatus.version || axiosStatus.version
    };

    console.log('📊 Résultats combinés:', combinedStatus);
    return combinedStatus;
  }

  // Vérifier si le backend est prêt pour les nouvelles pages
  async checkNewPagesReadiness(): Promise<{
    videos: boolean;
    library: boolean;
    about: boolean;
    recommendations: string[];
  }> {
    const status = await this.runFullTest();
    
    const result = {
      videos: status.endpoints.videos,
      library: status.endpoints.library && status.endpoints.users,
      about: true, // Page statique, pas besoin de backend
      recommendations: [] as string[]
    };

    if (!status.isConnected) {
      result.recommendations.push('Le backend Django n\'est pas accessible. Vérifiez qu\'il est démarré sur http://localhost:8000');
    }

    if (!status.endpoints.videos) {
      result.recommendations.push('L\'endpoint /videos/ n\'est pas disponible. Ajoutez-le au backend Django.');
    }

    if (!status.endpoints.library) {
      result.recommendations.push('L\'endpoint /library/ n\'est pas disponible. Ajoutez-le au backend Django.');
    }

    if (!status.endpoints.users) {
      result.recommendations.push('L\'endpoint /users/ n\'est pas disponible. Vérifiez la configuration du backend.');
    }

    return result;
  }
}

export const backendConnectivityService = new BackendConnectivityService(); 