import { apiClient } from './apiClient';

export interface PaymentRequest {
  audio_track_id: number;
  amount: number;
  payment_method: string;
}

export interface PaymentResponse {
  id: number;
  user: any;
  audio_track: any;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_method: string;
  transaction_id: string;
  created_at: string;
  updated_at: string;
}

export interface PurchaseResponse {
  id: number;
  audio_track: any;
  payment: PaymentResponse;
  purchased_at: string;
}

export interface AccessResponse {
  can_access: boolean;
  reason: 'free' | 'purchased' | 'not_purchased';
  price?: number;
}

class PaymentService {
  private isDevelopment = import.meta.env.DEV;

  // Acheter un titre audio
  async purchaseAudio(audioTrackId: number): Promise<{ message: string; purchase_id: number }> {
    try {
      if (this.isDevelopment) {
        // Simulation en mode développement
        await new Promise(resolve => setTimeout(resolve, 2000)); // Simuler un délai
        return {
          message: 'Achat simulé avec succès',
          purchase_id: Date.now()
        };
      }

      const response = await apiClient.post(`/audio/${audioTrackId}/purchase/`);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de l\'achat:', error);
      if (this.isDevelopment) {
        // En mode développement, simuler un succès même en cas d'erreur
        return {
          message: 'Achat simulé avec succès (mode développement)',
          purchase_id: Date.now()
        };
      }
      throw new Error('Erreur lors de l\'achat');
    }
  }

  // Vérifier si l'utilisateur peut accéder au contenu
  async checkAccess(audioTrackId: number): Promise<AccessResponse> {
    try {
      if (this.isDevelopment) {
        // Simulation en mode développement
        await new Promise(resolve => setTimeout(resolve, 500));
        return {
          can_access: false,
          reason: 'not_purchased',
          price: 1.99
        };
      }

      const response = await apiClient.get(`/audio/${audioTrackId}/can_access/`);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la vérification d\'accès:', error);
      if (this.isDevelopment) {
        // En mode développement, retourner un accès refusé par défaut
        return {
          can_access: false,
          reason: 'not_purchased',
          price: 1.99
        };
      }
      throw new Error('Erreur lors de la vérification d\'accès');
    }
  }

  // Obtenir l'historique des paiements
  async getPaymentHistory(): Promise<PaymentResponse[]> {
    try {
      if (this.isDevelopment) {
        // Simulation en mode développement
        await new Promise(resolve => setTimeout(resolve, 1000));
        return [
          {
            id: 1,
            user: { id: 1, email: 'demo@sunuaudio.com' },
            audio_track: { id: 1, title: 'Teranga', artist: 'Baaba Maal' },
            amount: 1.99,
            status: 'completed' as const,
            payment_method: 'card',
            transaction_id: 'TXN_123456',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
      }

      const response = await apiClient.get('/payments/');
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'historique des paiements:', error);
      if (this.isDevelopment) {
        return [];
      }
      throw new Error('Erreur lors de la récupération de l\'historique des paiements');
    }
  }

  // Obtenir les achats de l'utilisateur
  async getUserPurchases(): Promise<PurchaseResponse[]> {
    try {
      if (this.isDevelopment) {
        // Simulation en mode développement
        await new Promise(resolve => setTimeout(resolve, 1000));
        return [
          {
            id: 1,
            audio_track: { 
              id: 1, 
              title: 'Teranga', 
              artist: 'Baaba Maal',
              cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop'
            },
            payment: {
              id: 1,
              user: { id: 1, email: 'demo@sunuaudio.com' },
              audio_track: { id: 1, title: 'Teranga', artist: 'Baaba Maal' },
              amount: 1.99,
              status: 'completed' as const,
              payment_method: 'card',
              transaction_id: 'TXN_123456',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString()
            },
            purchased_at: new Date().toISOString()
          }
        ];
      }

      const response = await apiClient.get('/purchases/');
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des achats:', error);
      if (this.isDevelopment) {
        return [];
      }
      throw new Error('Erreur lors de la récupération des achats');
    }
  }

  // Simuler un paiement (pour les tests)
  async simulatePayment(audioTrackId: number, amount: number): Promise<PaymentResponse> {
    try {
      const response = await apiClient.post('/payments/', {
        audio_track_id: audioTrackId,
        amount: amount,
        payment_method: 'card'
      });
      return response.data;
    } catch (error) {
      throw new Error('Erreur lors de la simulation du paiement');
    }
  }
}

export const paymentService = new PaymentService(); 