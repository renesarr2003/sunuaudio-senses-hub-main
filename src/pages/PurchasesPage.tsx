import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CreditCard, 
  Play, 
  Download, 
  Calendar, 
  DollarSign, 
  CheckCircle,
  Clock,
  Music2
} from 'lucide-react';
import Header from '../components/Header';
import { paymentService, PurchaseResponse } from '@/services/paymentService';
import { useToast } from '@/hooks/use-toast';

const PurchasesPage = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [purchases, setPurchases] = useState<PurchaseResponse[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const translations = {
    fr: {
      title: 'Mes Achats',
      subtitle: 'Gérez vos achats et téléchargements',
      purchases: 'Achats',
      payments: 'Paiements',
      downloads: 'Téléchargements',
      play: 'Écouter',
      download: 'Télécharger',
      purchased: 'Acheté le',
      amount: 'Montant',
      status: 'Statut',
      completed: 'Complété',
      pending: 'En attente',
      failed: 'Échoué',
      refunded: 'Remboursé',
      noPurchases: 'Aucun achat pour le moment',
      noPayments: 'Aucun paiement pour le moment',
      totalSpent: 'Total dépensé',
      currency: '€'
    },
    wo: {
      title: 'Ñu Jar',
      subtitle: 'Tëral ñu jar yi ak téléchargement',
      purchases: 'Jar',
      payments: 'Paiement',
      downloads: 'Téléchargement',
      play: 'Dëgg',
      download: 'Télécharger',
      purchased: 'Jar na ci',
      amount: 'Xaalis',
      status: 'Xalaat',
      completed: 'Dëkk',
      pending: 'Ci xalaat',
      failed: 'Dëkkul',
      refunded: 'Dellu',
      noPurchases: 'Jar dara ci yoon',
      noPayments: 'Paiement dara ci yoon',
      totalSpent: 'Xaalis bu ëpp',
      currency: '€'
    }
  };

  const t = translations[language];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [purchasesData, paymentsData] = await Promise.all([
        paymentService.getUserPurchases(),
        paymentService.getPaymentHistory()
      ]);
      setPurchases(purchasesData);
      setPayments(paymentsData);
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de charger vos achats",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (track: any) => {
    console.log('Playing:', track.title);
    // Ici on peut ajouter la logique de lecture
  };

  const handleDownload = (track: any) => {
    console.log('Downloading:', track.title);
    // Ici on peut ajouter la logique de téléchargement
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      completed: { color: 'bg-green-500', text: t.completed },
      pending: { color: 'bg-yellow-500', text: t.pending },
      failed: { color: 'bg-red-500', text: t.failed },
      refunded: { color: 'bg-blue-500', text: t.refunded }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    
    return (
      <Badge className={`${config.color} text-white`}>
        {config.text}
      </Badge>
    );
  };

  const totalSpent = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + parseFloat(p.amount), 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header language={language} onLanguageChange={setLanguage} />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sunu-green"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />
      
      {/* Hero Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-sunu-dark via-sunu-gray to-background"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-sunu-green via-sunu-yellow to-sunu-red bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <CreditCard className="w-8 h-8 mx-auto mb-2 text-sunu-green" />
                <h3 className="text-2xl font-bold mb-1">{purchases.length}</h3>
                <p className="text-muted-foreground">{t.purchases}</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-sunu-yellow" />
                <h3 className="text-2xl font-bold mb-1">{totalSpent.toFixed(2)} {t.currency}</h3>
                <p className="text-muted-foreground">{t.totalSpent}</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Music2 className="w-8 h-8 mx-auto mb-2 text-sunu-red" />
                <h3 className="text-2xl font-bold mb-1">{payments.length}</h3>
                <p className="text-muted-foreground">{t.payments}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <Tabs defaultValue="purchases" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="purchases" className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                {t.purchases}
              </TabsTrigger>
              <TabsTrigger value="payments" className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                {t.payments}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="purchases" className="space-y-4">
              {purchases.length === 0 ? (
                <div className="text-center py-12">
                  <Music2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">{t.noPurchases}</h3>
                  <p className="text-muted-foreground">Commencez par acheter votre premier titre</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {purchases.map((purchase) => (
                    <Card key={purchase.id} className="glass-effect border-white/10">
                      <div className="relative">
                        <img 
                          src={purchase.audio_track.cover || '/placeholder.svg'} 
                          alt={purchase.audio_track.title}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-2 left-2 bg-sunu-green text-white">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {t.purchased}
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-lg mb-1">{purchase.audio_track.title}</h3>
                        <p className="text-muted-foreground mb-2">{purchase.audio_track.artist?.username}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(purchase.purchased_at).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {purchase.payment.amount} {t.currency}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            className="flex-1 bg-sunu-green hover:bg-sunu-green/80"
                            onClick={() => handlePlay(purchase.audio_track)}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            {t.play}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon"
                            onClick={() => handleDownload(purchase.audio_track)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="payments" className="space-y-4">
              {payments.length === 0 ? (
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">{t.noPayments}</h3>
                  <p className="text-muted-foreground">Aucun paiement effectué</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {payments.map((payment) => (
                    <Card key={payment.id} className="glass-effect border-white/10">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-sunu-green/20 rounded-lg flex items-center justify-center">
                              <Music2 className="w-6 h-6 text-sunu-green" />
                            </div>
                            <div>
                              <h3 className="font-semibold">{payment.audio_track.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {payment.audio_track.artist?.username}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-lg">{payment.amount} {t.currency}</p>
                            {getStatusBadge(payment.status)}
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-border">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {new Date(payment.created_at).toLocaleDateString()}
                            </span>
                            <span>ID: {payment.transaction_id}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default PurchasesPage; 