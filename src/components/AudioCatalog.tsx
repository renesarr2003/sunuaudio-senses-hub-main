
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Download, Heart, Clock, Music2, Headphones, Lock, CreditCard, CheckCircle } from 'lucide-react';
import { musicData, podcastData } from '../data/mediaContent';
import PaymentModal from './PaymentModal';
import { paymentService } from '@/services/paymentService';
import { useToast } from '@/hooks/use-toast';

interface AudioCatalogProps {
  language: 'fr' | 'wo';
}

interface AudioTrack {
  id: number;
  title: string;
  artist: string;
  price: number;
  is_premium: boolean;
  is_purchased?: boolean;
  description?: string;
  cover: string;
  genre: string;
  duration: string;
  plays?: number;
  likes?: number;
  isNew?: boolean;
  isPopular?: boolean;
}

const AudioCatalog: React.FC<AudioCatalogProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('music');
  const [currentPlaying, setCurrentPlaying] = useState<number | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<AudioTrack | null>(null);
  const [trackAccess, setTrackAccess] = useState<Record<number, boolean>>({});
  const { toast } = useToast();

  const translations = {
    fr: {
      title: 'Catalogue Audio',
      subtitle: 'Découvrez notre collection de musiques et podcasts',
      music: 'Musique',
      podcasts: 'Podcasts',
      series: 'Séries Audio',
      play: 'Écouter',
      download: 'Télécharger',
      duration: 'min',
      episodes: 'épisodes',
      new: 'Nouveau',
      popular: 'Populaire',
      plays: 'lectures',
      likes: 'j\'aime',
      purchase: 'Acheter',
      purchased: 'Acheté',
      premium: 'Premium',
      free: 'Gratuit',
      price: '€',
      accessDenied: 'Accès refusé',
      purchaseRequired: 'Achat requis pour accéder à ce contenu'
    },
    wo: {
      title: 'Liggëey bu Dëgg',
      subtitle: 'Gëm ñu liggëey yu baax yi ak podcast',
      music: 'Xëtu',
      podcasts: 'Podcast',
      series: 'Série yu Dëgg',
      play: 'Dëgg',
      download: 'Télécharger',
      duration: 'simili',
      episodes: 'épisode',
      new: 'Bu bees',
      popular: 'Yu ñu gën bëgg',
      plays: 'dégg',
      likes: 'bëgg',
      purchase: 'Jar',
      purchased: 'Jar na',
      premium: 'Premium',
      free: 'Balaa xaalis',
      price: '€',
      accessDenied: 'Accès refusé',
      purchaseRequired: 'Achat requis pour accéder à ce contenu'
    }
  };

  const t = translations[language];

  // Simuler des données avec prix et statut d'achat
  const tracksWithPricing: AudioTrack[] = musicData.map((track, index) => ({
    ...track,
    id: track.id,
    price: track.price || (index % 3 === 0 ? 0 : (index % 3 === 1 ? 1.99 : 2.99)),
    is_premium: track.is_premium || index % 3 !== 0,
    is_purchased: false,
    artist: track.artist
  }));

  const handlePlayTrack = async (track: AudioTrack) => {
    try {
      if (track.price > 0 && !track.is_purchased && !trackAccess[track.id]) {
        // Vérifier l'accès seulement si c'est un titre payant
        try {
          const access = await paymentService.checkAccess(track.id);
          if (!access.can_access) {
            setSelectedTrack(track);
            setShowPaymentModal(true);
            return;
          }
        } catch (error) {
          console.error('Erreur lors de la vérification d\'accès:', error);
          // En cas d'erreur, permettre l'accès pour les tests
          setTrackAccess(prev => ({ ...prev, [track.id]: true }));
        }
      }

      setCurrentPlaying(currentPlaying === track.id ? null : track.id);
      console.log('Playing track:', track.id);
      
      toast({
        title: "Lecture",
        description: `Lecture de "${track.title}"`,
        variant: "default",
      });
    } catch (error) {
      console.error('Erreur lors de la lecture:', error);
      toast({
        title: "Erreur",
        description: "Impossible de lire ce titre",
        variant: "destructive",
      });
    }
  };

  const handlePurchase = (track: AudioTrack) => {
    setSelectedTrack(track);
    setShowPaymentModal(true);
  };

  const handlePurchaseSuccess = () => {
    if (selectedTrack) {
      setTrackAccess(prev => ({ ...prev, [selectedTrack.id]: true }));
      toast({
        title: "Achat réussi !",
        description: `Vous pouvez maintenant écouter "${selectedTrack.title}"`,
        variant: "default",
      });
    }
  };

  const handleDownload = (item: any) => {
    console.log('Downloading:', item.title);
    toast({
      title: "Téléchargement",
      description: `Téléchargement de "${item.title}"`,
      variant: "default",
    });
  };

  const handleLike = (item: any) => {
    console.log('Liking:', item.title);
    toast({
      title: "Like",
      description: `Vous avez aimé "${item.title}"`,
      variant: "default",
    });
  };

  const renderActionButton = (track: AudioTrack) => {
    if (track.price === 0) {
      return (
        <Button 
          className="flex-1 bg-sunu-green hover:bg-sunu-green/80"
          onClick={() => handlePlayTrack(track)}
        >
          <Play className="w-4 h-4 mr-2" />
          {t.play}
        </Button>
      );
    }

    if (track.is_purchased || trackAccess[track.id]) {
      return (
        <Button 
          className="flex-1 bg-sunu-green hover:bg-sunu-green/80"
          onClick={() => handlePlayTrack(track)}
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          {t.play}
        </Button>
      );
    }

    return (
      <Button 
        className="flex-1 bg-sunu-yellow text-black hover:bg-sunu-yellow/80"
        onClick={() => handlePurchase(track)}
      >
        <CreditCard className="w-4 h-4 mr-2" />
        {track.price.toFixed(2)} {t.price}
      </Button>
    );
  };

  return (
    <section className="py-16 px-4 bg-card/20">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="music" className="flex items-center gap-2">
              <Music2 className="w-4 h-4" />
              {t.music}
            </TabsTrigger>
            <TabsTrigger value="podcasts" className="flex items-center gap-2">
              <Headphones className="w-4 h-4" />
              {t.podcasts}
            </TabsTrigger>
            <TabsTrigger value="series" className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {t.series}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="music" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tracksWithPricing.map((track) => (
                <Card key={track.id} className="group hover-scale glass-effect border-white/10">
                  <div className="relative">
                    <img 
                      src={track.cover} 
                      alt={track.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {track.isNew && (
                      <Badge className="absolute top-2 left-2 bg-sunu-green text-white">
                        {t.new}
                      </Badge>
                    )}
                    {track.isPopular && (
                      <Badge className="absolute top-2 right-2 bg-sunu-red text-white">
                        {t.popular}
                      </Badge>
                    )}
                    {track.price > 0 && !track.is_purchased && !trackAccess[track.id] && (
                      <Badge className="absolute top-2 left-2 bg-sunu-yellow text-black">
                        {track.price.toFixed(2)} {t.price}
                      </Badge>
                    )}
                    {track.price === 0 && (
                      <Badge className="absolute top-2 left-2 bg-sunu-green text-white">
                        {t.free}
                      </Badge>
                    )}
                    {(track.is_purchased || trackAccess[track.id]) && (
                      <Badge className="absolute top-2 left-2 bg-sunu-green text-white">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {t.purchased}
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg">
                      {track.price > 0 && !track.is_purchased && !trackAccess[track.id] ? (
                        <Button 
                          size="lg" 
                          className="bg-sunu-yellow hover:bg-sunu-yellow/80 text-black rounded-full w-16 h-16"
                          onClick={() => handlePurchase(track)}
                        >
                          <CreditCard className="w-6 h-6" />
                        </Button>
                      ) : (
                        <Button 
                          size="lg" 
                          className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-16 h-16"
                          onClick={() => handlePlayTrack(track)}
                        >
                          <Play className="w-6 h-6 ml-1" />
                        </Button>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-1">{track.title}</h3>
                    <p className="text-muted-foreground mb-2">{track.artist}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span>{track.genre}</span>
                      <span>{track.duration}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span>{track.plays?.toLocaleString()} {t.plays}</span>
                      <span>{track.likes?.toLocaleString()} {t.likes}</span>
                    </div>
                    <div className="flex gap-2">
                      {renderActionButton(track)}
                      <Button 
                        variant="outline" 
                        size="icon"
                        onClick={() => handleDownload(track)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="icon"
                        onClick={() => handleLike(track)}
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="podcasts" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {podcastData.map((podcast) => (
                <Card key={podcast.id} className="group hover-scale glass-effect border-white/10">
                  <div className="relative">
                    <img 
                      src={podcast.cover} 
                      alt={podcast.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {podcast.isNew && (
                      <Badge className="absolute top-2 left-2 bg-sunu-green text-white">
                        {t.new}
                      </Badge>
                    )}
                    {podcast.isPopular && (
                      <Badge className="absolute top-2 left-2 bg-sunu-red text-white">
                        {t.popular}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-1">{podcast.title}</h3>
                    <p className="text-muted-foreground mb-2">{podcast.host}</p>
                    <p className="text-sm text-muted-foreground mb-2">{podcast.description}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <span>{podcast.category}</span>
                      <span>{podcast.episodes} {t.episodes}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mb-4">
                      <span>{podcast.subscribers?.toLocaleString()} abonnés</span>
                    </div>
                    <Button className="w-full bg-sunu-yellow text-black hover:bg-sunu-yellow/80">
                      <Headphones className="w-4 h-4 mr-2" />
                      {t.play}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="series" className="space-y-4">
            <div className="text-center py-12">
              <Clock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Bientôt disponible</h3>
              <p className="text-muted-foreground">Les séries audio arrivent prochainement</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modal de paiement */}
      {selectedTrack && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          audioTrack={selectedTrack}
          onSuccess={handlePurchaseSuccess}
        />
      )}
    </section>
  );
};

export default AudioCatalog;
