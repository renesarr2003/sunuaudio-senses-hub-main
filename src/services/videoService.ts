import { apiClient } from './apiClient';

export interface VideoTrack {
  id: number;
  title: string;
  artist: {
    id: number;
    username: string;
    email: string;
  };
  video_file: string;
  thumbnail?: string;
  is_premium: boolean;
  price: number;
  description: string;
  duration: number;
  genre: string;
  tags: string[];
  license: string;
  view_count: number;
  resolution: string;
  file_size: number;
  created_at: string;
  updated_at: string;
  is_purchased: boolean;
}

export interface VideoUploadData {
  title: string;
  description: string;
  genre: string;
  tags: string[];
  is_premium: boolean;
  price: number;
  license: string;
  video_file: File;
  thumbnail?: File;
}

export interface VideoUpdateData {
  title?: string;
  description?: string;
  genre?: string;
  tags?: string[];
  is_premium?: boolean;
  price?: number;
  license?: string;
}

class VideoService {
  private baseUrl = '/videos/';  // Maintenant correct après la correction des URLs

  // Récupérer toutes les vidéos
  async getAllVideos(): Promise<VideoTrack[]> {
    try {
      const response = await apiClient.get(this.baseUrl);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des vidéos:', error);
      throw error;
    }
  }

  // Récupérer les vidéos de l'artiste connecté
  async getMyVideos(): Promise<VideoTrack[]> {
    try {
      const response = await apiClient.get(`${this.baseUrl}my_videos/`);
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération de mes vidéos:', error);
      
      // Si l'endpoint n'existe pas, retourner un tableau vide
      if (error.response?.status === 404) {
        console.warn('⚠️ Endpoint my_videos non trouvé, retour d\'un tableau vide');
        return [];
      }
      
      throw error;
    }
  }

  // Récupérer une vidéo par ID
  async getVideoById(id: number): Promise<VideoTrack> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Publier une nouvelle vidéo
  async uploadVideo(data: VideoUploadData): Promise<VideoTrack> {
    try {
      console.log('🎬 Début de l\'upload vidéo...');
      console.log('📤 Données à envoyer:', data);
      
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('genre', data.genre);
      formData.append('tags', JSON.stringify(data.tags));
      formData.append('is_premium', data.is_premium.toString());
      formData.append('price', data.price.toString());
      formData.append('license', data.license);
      formData.append('video_file', data.video_file);
      
      if (data.thumbnail) {
        formData.append('thumbnail', data.thumbnail);
      }

      console.log('🌐 URL de la requête:', `${apiClient.defaults.baseURL}${this.baseUrl}`);
      console.log('📋 FormData contenu:');
      for (let [key, value] of formData.entries()) {
        console.log(`  ${key}: ${value}`);
      }

      // Utiliser l'endpoint correct pour l'upload
      const response = await apiClient.post(this.baseUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      console.log('✅ Upload vidéo réussi:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de l\'upload de la vidéo:', error);
      if (error.response) {
        console.error('📊 Status:', error.response.status);
        console.error('📄 Données d\'erreur:', error.response.data);
        console.error('📋 Headers:', error.response.headers);
      }
      throw error;
    }
  }

  // Mettre à jour une vidéo
  async updateVideo(id: number, data: VideoUpdateData): Promise<VideoTrack> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${id}/update_video/`, data);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Supprimer une vidéo
  async deleteVideo(id: number): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}${id}/`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Acheter une vidéo
  async purchaseVideo(id: number): Promise<any> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${id}/purchase/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de l'achat de la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Vérifier l'accès à une vidéo
  async checkVideoAccess(id: number): Promise<any> {
    try {
      const response = await apiClient.get(`${this.baseUrl}${id}/can_access/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la vérification d'accès à la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Enregistrer une vue
  async recordVideoView(id: number): Promise<any> {
    try {
      const response = await apiClient.post(`${this.baseUrl}${id}/record_view/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de l'enregistrement de la vue pour la vidéo ${id}:`, error);
      throw error;
    }
  }

  // Test de connectivité
  async testConnectivity(): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      console.log('🎬 Test de connectivité vidéo...');
      
      const response = await apiClient.get(this.baseUrl);
      
      console.log('✅ Endpoint vidéo accessible');
      console.log(`📊 Status: ${response.status}`);
      console.log(`📄 Données: ${response.data.length} vidéos trouvées`);
      
      return {
        success: true,
        message: `Connectivité vidéo OK - ${response.data.length} vidéos disponibles`,
        data: response.data
      };
    } catch (error: any) {
      console.error('❌ Erreur de connectivité vidéo:', error);
      
      return {
        success: false,
        message: `Erreur de connectivité: ${error.message}`,
        data: error.response?.data || error
      };
    }
  }
}

export const videoService = new VideoService();
