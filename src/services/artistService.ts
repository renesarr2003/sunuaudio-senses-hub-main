import { apiClient } from './apiClient';

export interface Artist {
  id: number;
  user: {
    id: number;
    email: string;
    username: string;
    role: string;
    is_verified: boolean;
  };
  biography: string;
  social_media: Record<string, string>;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface ArtistRegistrationData {
  user: {
    email: string;
    username: string;
    password: string;
    phone?: string;
  };
  artist: {
    biography?: string;
    social_media?: Record<string, string>;
  };
}

class ArtistService {
  private baseUrl = '/artists';

  async getAllArtists(): Promise<Artist[]> {
    try {
      const response = await apiClient.get(this.baseUrl);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des artistes:', error);
      throw error;
    }
  }

  async getArtistById(id: number): Promise<Artist> {
    try {
      const response = await apiClient.get(`${this.baseUrl}/${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la récupération de l'artiste ${id}:`, error);
      throw error;
    }
  }

  async registerArtist(data: ArtistRegistrationData): Promise<any> {
    try {
      // Restructurer les données selon le format attendu par le backend
      const requestData = {
        email: data.user.email,
        username: data.user.username,
        password: data.user.password,
        password_confirm: data.user.password, // Le backend attend password_confirm
        phone: data.user.phone || '',
        biography: data.artist?.biography || '',
        social_media: data.artist?.social_media || {}
      };
       
      console.log('📤 Données envoyées au backend:', JSON.stringify(requestData, null, 2));
      console.log('🌐 URL de la requête:', `${apiClient.defaults.baseURL}${this.baseUrl}/register/`);
      
      const response = await apiClient.post(`${this.baseUrl}/register/`, requestData);
      console.log('✅ Réponse du backend:', response.data);
      return response.data;
    } catch (error: any) {
      console.error('❌ Erreur lors de l\'inscription de l\'artiste:', error);
      
      if (error.response) {
        console.error('📊 Status:', error.response.status);
        console.error('📄 Données d\'erreur:', JSON.stringify(error.response.data, null, 2));
        console.error('📋 Headers:', error.response.headers);
        
        // Créer une erreur personnalisée avec plus de détails
        const customError = new Error();
        customError.message = 'Erreur d\'inscription';
        customError.response = error.response;
        
        // Ajouter des informations supplémentaires selon le type d'erreur
        if (error.response.status === 400) {
          if (error.response.data?.details?.email) {
            customError.message = 'Email déjà utilisé';
          } else if (error.response.data?.details?.username) {
            customError.message = 'Nom d\'utilisateur déjà pris';
          } else if (error.response.data?.details?.password) {
            customError.message = 'Erreur de mot de passe';
          }
        } else if (error.response.status === 500) {
          customError.message = 'Erreur serveur - Veuillez réessayer plus tard';
        }
        
        throw customError;
      } else if (error.request) {
        // Erreur réseau
        const networkError = new Error('Erreur de connexion - Vérifiez votre connexion internet');
        networkError.request = error.request;
        throw networkError;
      } else {
        // Erreur générale
        throw error;
      }
    }
  }

  async updateArtist(id: number, data: Partial<Artist>): Promise<Artist> {
    try {
      const response = await apiClient.put(`${this.baseUrl}/${id}/`, data);
      return response.data;
    } catch (error) {
      console.error(`Erreur lors de la mise à jour de l'artiste ${id}:`, error);
      throw error;
    }
  }

  async deleteArtist(id: number): Promise<void> {
    try {
      await apiClient.delete(`${this.baseUrl}/${id}/`);
    } catch (error) {
      console.error(`Erreur lors de la suppression de l'artiste ${id}:`, error);
      throw error;
    }
  }

  // Test de connectivité spécifique aux artistes
  async testConnectivity(): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      console.log('🧪 Test de connectivité des artistes...');
      
      // Test 1: Vérifier si l'endpoint répond
      const response = await apiClient.get(this.baseUrl);
      
      console.log('✅ Endpoint artistes accessible');
      console.log(`📊 Status: ${response.status}`);
      console.log(`📄 Données reçues: ${response.data.length} artistes`);
      
      return {
        success: true,
        message: `Connectivité OK - ${response.data.length} artistes trouvés`,
        data: response.data
      };
    } catch (error: any) {
      console.error('❌ Erreur de connectivité artistes:', error);
      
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

export const artistService = new ArtistService();
