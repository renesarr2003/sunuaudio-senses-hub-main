import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Lock, CheckCircle, AlertCircle } from 'lucide-react';
import { paymentService } from '@/services/paymentService';
import { useToast } from '@/hooks/use-toast';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  audioTrack: {
    id: number;
    title: string;
    artist: string;
    price: number;
    description?: string;
  };
  onSuccess?: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  audioTrack,
  onSuccess
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const { toast } = useToast();

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Validation des champs
      if (!cardholderName.trim()) {
        throw new Error('Le nom du titulaire est requis');
      }
      if (!cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
        throw new Error('Numéro de carte invalide');
      }
      if (!expiryDate.match(/^\d{2}\/\d{2}$/)) {
        throw new Error('Date d\'expiration invalide');
      }
      if (!cvv.match(/^\d{3,4}$/)) {
        throw new Error('CVV invalide');
      }

      await paymentService.purchaseAudio(audioTrack.id);
      
      toast({
        title: "Achat réussi !",
        description: `Vous avez acheté "${audioTrack.title}" avec succès.`,
        variant: "default",
      });

      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Erreur de paiement:', error);
      toast({
        title: "Erreur de paiement",
        description: error instanceof Error ? error.message : "Une erreur s'est produite lors du paiement. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    if (!isProcessing) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            Paiement sécurisé
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Résumé de l'achat */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{audioTrack.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    par {audioTrack.artist}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">
                    {audioTrack.price.toFixed(2)} €
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Formulaire de paiement */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardholder">Nom du titulaire</Label>
              <Input
                id="cardholder"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                placeholder="Nom complet"
                required
                disabled={isProcessing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">Numéro de carte</Label>
              <Input
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
                disabled={isProcessing}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Date d'expiration</Label>
                <Input
                  id="expiry"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  placeholder="MM/AA"
                  maxLength={5}
                  required
                  disabled={isProcessing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="123"
                  maxLength={4}
                  required
                  disabled={isProcessing}
                />
              </div>
            </div>

            {/* Sécurité */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="w-4 h-4" />
              <span>Paiement sécurisé par SSL</span>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Traitement en cours...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Payer {audioTrack.price.toFixed(2)} €
                </>
              )}
            </Button>
          </form>

          {/* Informations de sécurité */}
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Vos informations de paiement sont sécurisées</p>
            <p>• Aucun frais caché</p>
            <p>• Accès immédiat après paiement</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal; 