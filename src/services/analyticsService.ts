import { apiClient } from './apiClient';

export interface AnalyticsData {
  period: {
    start_date: string;
    end_date: string;
    days: number;
  };
  overview: {
    total_plays: number;
    total_revenue: number;
    total_audios: number;
    avg_plays_per_audio: number;
  };
  top_audios: Array<{
    id: number;
    title: string;
    play_count: number;
    revenue: number;
  }>;
  daily_stats: Array<{
    date: string;
    plays: number;
    revenue: number;
  }>;
}

export interface RevenueData {
  total_revenue: number;
  total_sales: number;
  monthly_revenue: Array<{
    month: number;
    revenue: number;
    sales: number;
  }>;
  recent_payments: Array<{
    id: number;
    audio_title: string;
    amount: number;
    buyer: string;
    date: string;
  }>;
}

class AnalyticsService {
  private baseUrl = '/analytics/';

  // Récupérer les analytics de l'artiste
  async getArtistAnalytics(days: number = 30): Promise<AnalyticsData> {
    try {
      const response = await apiClient.get(`${this.baseUrl}artist/analytics/?days=${days}`);
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération des analytics:', error);
      
      // Si l'endpoint retourne une erreur, retourner des données par défaut
      if (error.response?.status >= 400) {
        console.warn('⚠️ Erreur pour les analytics, retour de données par défaut');
        return {
          period: {
            start_date: new Date().toISOString(),
            end_date: new Date().toISOString(),
            days: days
          },
          overview: {
            total_plays: 0,
            total_revenue: 0,
            total_audios: 0,
            avg_plays_per_audio: 0
          },
          top_audios: [],
          daily_stats: []
        };
      }
      
      throw error;
    }
  }

  // Récupérer les revenus de l'artiste
  async getArtistRevenue(): Promise<RevenueData> {
    try {
      const response = await apiClient.get(`${this.baseUrl}artist/revenue/`);
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération des revenus:', error);
      
      // Si l'endpoint retourne une erreur 500, retourner des données par défaut
      if (error.response?.status === 500) {
        console.warn('⚠️ Erreur serveur pour les revenus, retour de données par défaut');
        return {
          total_revenue: 0,
          total_sales: 0,
          monthly_revenue: [],
          recent_payments: []
        };
      }
      
      throw error;
    }
  }

  // Enregistrer une écoute d'audio
  async recordAudioPlay(audioId: number, durationSeconds: number = 0): Promise<any> {
    try {
      const response = await apiClient.post(this.baseUrl, {
        audio: audioId,
        duration_seconds: durationSeconds
      });
      return response.data;
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de l\'écoute:', error);
      throw error;
    }
  }

  // Test de connectivité
  async testConnectivity(): Promise<{ success: boolean; message: string; data?: any }> {
    try {
      console.log('🧪 Test de connectivité analytics...');
      
      const response = await apiClient.get(this.baseUrl);
      
      console.log('✅ Endpoint analytics accessible');
      console.log(`📊 Status: ${response.status}`);
      
      return {
        success: true,
        message: 'Connectivité analytics OK',
        data: response.data
      };
    } catch (error: any) {
      console.error('❌ Erreur de connectivité analytics:', error);
      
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

export const analyticsService = new AnalyticsService();

