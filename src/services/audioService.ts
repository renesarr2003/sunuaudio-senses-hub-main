import { apiClient } from './apiClient';

export interface AudioTrack {
  id: number;
  title: string;
  artist: {
    id: number;
    email: string;
    username: string;
    role: string;
  };
  audio_file: string;
  artist_image?: string;
  is_premium: boolean;
  price: number;
  description: string;
  duration: number;
  genre: string;
  tags: string[];
  license: string;
  listen_count: number;
  created_at: string;
  updated_at: string;
  is_purchased?: boolean;
}

export interface AudioUploadData {
  title: string;
  description: string;
  genre: string;
  tags: string[];
  is_premium: boolean;
  price: number;
  license: string;
  audio_file: File;
  artist_image?: File;
}

export interface AudioUpdateData {
  title?: string;
  description?: string;
  genre?: string;
  tags?: string[];
  is_premium?: boolean;
  price?: number;
  license?: string;
}

class AudioService {
  private baseUrl = '/audio/';

  // Récupérer tous les audios
  async getAllAudios(): Promise<AudioTrack[]> {
    try {
      const response = await apiClient.get(this.baseUrl);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des audios:', error);
      throw error;
    }
  }

  // Récupérer les audios de l'artiste connecté
  async getMyAudios(): Promise<AudioTrack[]> {
    try {
      const response = await apiClient.get(`${this.baseUrl}my_audios/`);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération de mes audios:', error);
      throw error;
    }
  }

  // Récupérer un audio par ID
  async getAudioById(id: number): Promise<AudioTrack> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de l'audio ${id}:`, error);
      throw error;
    }
  }

  // Publier un nouvel audio
  async uploadAudio(data: AudioUploadData): Promise<AudioTrack> {
    try {
      console.log('🎵 Début de l\'upload audio...');
      console.log('📤 Données à envoyer:', data);
      
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('genre', data.genre);
      formData.append('tags', JSON.stringify(data.tags));
      formData.append('is_premium', data.is_premium.toString());
      formData.append('price', data.price.toString());
      formData.append('license', data.license);
      formData.append('audio_file', data.audio_file);
      
      // Ajouter l'image de l'artiste si elle existe
      if (data.artist_image) {
        formData.append('artist_image', data.artist_image);
      }

      console.log('🌐 URL de la requête:', `${apiClient.defaults.baseURL}${this.baseUrl}`);
      console.log('📋 FormData contenu:');
      for (let [key, value] of formData.entries()) {
        console.log(`  ${key}: ${value}`);
      }

      const response = await apiClient.post(this.baseUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log('✅ Upload réussi:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de l\'upload de l\'audio:', error);
      if (error.response) {
        console.error('📊 Status:', error.response.status);
        console.error('📄 Données d\'erreur:', error.response.data);
        console.error('📋 Headers:', error.response.headers);
      }
      throw error;
    }
  }

  // Mettre à jour un audio
  async updateAudio(id: number, data: AudioUpdateData): Promise<AudioTrack> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${id}/update_audio/`, data);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de l'audio ${id}:`, error);
      throw error;
    }
  }

  // Supprimer un audio
  async deleteAudio(id: number): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}${id}/`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'audio ${id}:`, error);
      throw error;
    }
  }

  // Acheter un audio
  async purchaseAudio(id: number): Promise<any> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${id}/purchase/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de l'achat de l'audio ${id}:`, error);
      throw error;
    }
  }

  // Vérifier l'accès à un audio
  async checkAudioAccess(id: number): Promise<any> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${id}/can_access/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la vérification d'accès à l'audio ${id}:`, error);
      throw error;
    }
  }

  // Test de connectivité
  async testConnectivity(): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      console.log('🧪 Test de connectivité audio...');
      
      const response = await apiClient.get(this.baseUrl);
      
      console.log('✅ Endpoint audio accessible');
      console.log(`📊 Status: ${response.status}`);
      console.log(`📄 Données reçues: ${response.data.length} audios`);
      
      return {
        success: true,
        message: `Connectivité OK - ${response.data.length} audios trouvés`,
        data: response.data
      };
    } catch (error: any) {
      console.error('❌ Erreur de connectivité audio:', error);
      
      if (error.response) {
        return {
          success: false,
          message: `Erreur ${error.response.status}: ${error.response.statusText}`
        };
      } else if (error.request) {
        return {
          success: false,
          message: 'Serveur non accessible - vérifiez que le backend est démarré'
        };
      } else {
        return {
          success: false,
          message: `Erreur: ${error.message}`
        };
      }
    }
  }
}

export const audioService = new AudioService();
