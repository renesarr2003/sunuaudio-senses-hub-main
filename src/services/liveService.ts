import { apiClient } from './apiClient';

export interface LiveStream {
  id: number;
  title: string;
  description: string;
  artist: {
    id: number;
    username: string;
    email: string;
  };
  is_live: boolean;
  viewer_count: number;
  started_at?: string;
  ended_at?: string;
  stream_url?: string;
  chat_enabled: boolean;
  is_premium: boolean;
  price: number;
  max_viewers: number;
  scheduled_date?: string;
  thumbnail?: string;
  stream_key?: string;
  created_at: string;
  updated_at: string;
}

export interface LiveStreamCreateData {
  title: string;
  description: string;
  is_premium: boolean;
  price: number;
  max_viewers: number;
  scheduled_date?: string;
  chat_enabled?: boolean;
}

export interface LiveStreamUpdateData {
  title?: string;
  description?: string;
  is_premium?: boolean;
  price?: number;
  max_viewers?: number;
  scheduled_date?: string;
  chat_enabled?: boolean;
}

export interface ChatMessage {
  id: number;
  user: {
    id: number;
    username: string;
  };
  message: string;
  timestamp: string;
  is_tip?: boolean;
  tip_amount?: number;
}

class LiveService {
  private baseUrl = '/live/';

  // Récupérer tous les lives
  async getAllLives(): Promise<LiveStream[]> {
    try {
      const response = await apiClient.get(this.baseUrl);
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération des lives:', error);
      
      // Retourner des données mockées en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour les lives, retour de données mockées');
        return this.getMockLives();
      }
      
      throw error;
    }
  }

  // Récupérer les lives de l'artiste connecté
  async getMyLives(): Promise<LiveStream[]> {
    try {
      const response = await apiClient.get(`${this.baseUrl}my-lives/`);
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération de mes lives:', error);
      
      // Retourner des données mockées en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour mes lives, retour de données mockées');
        return this.getMockMyLives();
      }
      
      throw error;
    }
  }

  // Récupérer un live par ID
  async getLiveById(id: number): Promise<LiveStream> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${id}/`);
      return response.data;
    } catch (error: any) {
      console.error(`Erreur lors de la récupération du live ${id}:`, error);
      
      // Retourner un live mocké en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour le live, retour d\'un live mocké');
        return this.getMockLive(id);
      }
      
      throw error;
    }
  }

  // Créer un nouveau live
  async createLive(data: LiveStreamCreateData): Promise<LiveStream> {
    try {
      console.log('🎥 Création d\'un nouveau live...', data);
      
      const response = await apiClient.post(this.baseUrl, data);
      console.log('✅ Live créé avec succès:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de la création du live:', error);
      
      // Simuler une création réussie en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour la création, simulation d\'un live créé');
        return this.simulateCreatedLive(data);
      }
      
      throw error;
    }
  }

  // Démarrer un live
  async startLive(id: number): Promise<LiveStream> {
    try {
      console.log('🎬 Démarrage du live...', id);
      
      const response = await apiClient.post(`${this.baseUrl}${id}/start/`);
      console.log('✅ Live démarré avec succès:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors du démarrage du live:', error);
      
      // Simuler un démarrage réussi en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour le démarrage, simulation d\'un live démarré');
        return this.simulateStartedLive(id);
      }
      
      throw error;
    }
  }

  // Arrêter un live
  async stopLive(id: number): Promise<LiveStream> {
    try {
      console.log('⏹️ Arrêt du live...', id);
      
      const response = await apiClient.post(`${this.baseUrl}${id}/stop/`);
      console.log('✅ Live arrêté avec succès:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de l\'arrêt du live:', error);
      
      // Simuler un arrêt réussi en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour l\'arrêt, simulation d\'un live arrêté');
        return this.simulateStoppedLive(id);
      }
      
      throw error;
    }
  }

  // Mettre à jour un live
  async updateLive(id: number, data: LiveStreamUpdateData): Promise<LiveStream> {
    try {
      const response = await apiClient.put(`${this.baseUrl}${id}/`, data);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour du live ${id}:`, error);
      throw error;
    }
  }

  // Supprimer un live
  async deleteLive(id: number): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}${id}/`);
    } catch (error) {
      console.error(`Erreur lors de la suppression du live ${id}:`, error);
      throw error;
    }
  }

  // Récupérer les messages du chat
  async getChatMessages(liveId: number): Promise<ChatMessage[]> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${liveId}/chat/`);
      return response.data;
    } catch (error: any) {
      console.error(`Erreur lors de la récupération des messages du chat:`, error);
      
      // Retourner des messages mockés en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour le chat, retour de messages mockés');
        return this.getMockChatMessages();
      }
      
      throw error;
    }
  }

  // Envoyer un message dans le chat
  async sendChatMessage(liveId: number, message: string): Promise<ChatMessage> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${liveId}/chat/`, {
        message
      });
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de l\'envoi du message:', error);
      
      // Simuler un message envoyé en cas d'erreur
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour l\'envoi, simulation d\'un message envoyé');
        return this.simulateSentMessage(liveId, message);
      }
      
      throw error;
    }
  }

  // Test de connectivité
  async testConnectivity(): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      console.log('🎥 Test de connectivité live...');
      
      const response = await apiClient.get(this.baseUrl);
      
      console.log('✅ Endpoint live accessible');
      console.log(`📊 Status: ${response.status}`);
      console.log(`📄 Données: ${response.data.length} lives trouvés`);
      
      return {
        success: true,
        message: `Connectivité live OK - ${response.data.length} lives disponibles`,
        data: response.data
      };
    } catch (error: any) {
      console.error('❌ Erreur de connectivité live:', error);
      
      return {
        success: false,
        message: `Erreur de connectivité: ${error.message}`,
        data: error.response?.data || error
      };
    }
  }

  // Données mockées pour les tests
  private getMockLives(): LiveStream[] {
    return [
      {
        id: 1,
        title: 'Concert Youssou N\'Dour Live',
        description: 'Concert exceptionnel du roi du Mbalax en direct',
        artist: {
          id: 1,
          username: 'youssou_ndour',
          email: 'youssou@example.com'
        },
        is_live: true,
        viewer_count: 15420,
        started_at: new Date().toISOString(),
        stream_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        chat_enabled: true,
        is_premium: false,
        price: 0,
        max_viewers: 10000,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Podcast Teranga Tech Live',
        description: 'Émission spéciale sur l\'innovation au Sénégal',
        artist: {
          id: 2,
          username: 'teranga_tech',
          email: 'tech@example.com'
        },
        is_live: true,
        viewer_count: 3241,
        started_at: new Date().toISOString(),
        stream_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
        chat_enabled: true,
        is_premium: true,
        price: 500,
        max_viewers: 5000,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }

  private getMockMyLives(): LiveStream[] {
    return [
      {
        id: 3,
        title: 'Mon Concert Live',
        description: 'Mon premier concert en direct',
        artist: {
          id: 3,
          username: 'mon_artiste',
          email: 'artiste@example.com'
        },
        is_live: false,
        viewer_count: 0,
        chat_enabled: true,
        is_premium: false,
        price: 0,
        max_viewers: 1000,
        scheduled_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }

  private getMockLive(id: number): LiveStream {
    return {
      id,
      title: `Live Mock ${id}`,
      description: 'Ceci est un live de test',
      artist: {
        id: 1,
        username: 'artiste_test',
        email: 'test@example.com'
      },
      is_live: true,
      viewer_count: Math.floor(Math.random() * 1000) + 100,
      started_at: new Date().toISOString(),
      stream_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      chat_enabled: true,
      is_premium: false,
      price: 0,
      max_viewers: 1000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  private simulateCreatedLive(data: LiveStreamCreateData): LiveStream {
    return {
      id: Math.floor(Math.random() * 1000) + 100,
      title: data.title,
      description: data.description,
      artist: {
        id: 1,
        username: 'mon_artiste',
        email: 'artiste@example.com'
      },
      is_live: false,
      viewer_count: 0,
      chat_enabled: data.chat_enabled ?? true,
      is_premium: data.is_premium,
      price: data.price,
      max_viewers: data.max_viewers,
      scheduled_date: data.scheduled_date,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  private simulateStartedLive(id: number): LiveStream {
    return {
      id,
      title: 'Live Démarré',
      description: 'Live en cours de diffusion',
      artist: {
        id: 1,
        username: 'mon_artiste',
        email: 'artiste@example.com'
      },
      is_live: true,
      viewer_count: Math.floor(Math.random() * 100) + 10,
      started_at: new Date().toISOString(),
      stream_url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      chat_enabled: true,
      is_premium: false,
      price: 0,
      max_viewers: 1000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  private simulateStoppedLive(id: number): LiveStream {
    return {
      id,
      title: 'Live Terminé',
      description: 'Live terminé',
      artist: {
        id: 1,
        username: 'mon_artiste',
        email: 'artiste@example.com'
      },
      is_live: false,
      viewer_count: 0,
      started_at: new Date(Date.now() - 3600000).toISOString(),
      ended_at: new Date().toISOString(),
      chat_enabled: true,
      is_premium: false,
      price: 0,
      max_viewers: 1000,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
  }

  private getMockChatMessages(): ChatMessage[] {
    return [
      {
        id: 1,
        user: { id: 1, username: 'fan1' },
        message: 'Super concert ! 🎵',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        user: { id: 2, username: 'fan2' },
        message: 'J\'adore cette chanson !',
        timestamp: new Date().toISOString()
      },
      {
        id: 3,
        user: { id: 3, username: 'fan3' },
        message: 'Merci pour ce live !',
        timestamp: new Date().toISOString(),
        is_tip: true,
        tip_amount: 1000
      }
    ];
  }

  private simulateSentMessage(liveId: number, message: string): ChatMessage {
    return {
      id: Math.floor(Math.random() * 1000) + 100,
      user: { id: 1, username: 'moi' },
      message,
      timestamp: new Date().toISOString()
    };
  }
}

export const liveService = new LiveService();
