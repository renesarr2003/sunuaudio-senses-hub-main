
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import LiveEvents from '../components/LiveEvents';
import AudioCatalog from '../components/AudioCatalog';
import ArtistInterface from '../components/ArtistInterface';
import PlaylistManager from '../components/PlaylistManager';
import MediaPlayer from '../components/MediaPlayer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Radio, Music, Headphones, Zap, Users, TrendingUp } from 'lucide-react';
import { musicData } from '../data/mediaContent';

const Index = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const navigate = useNavigate();

  const translations = {
    fr: {
      heroTitle: 'Découvrez la Culture Sénégalaise',
      heroSubtitle: 'Écoutez, regardez et vivez les meilleurs contenus audio et vidéo du Sénégal. Concerts live, podcasts exclusifs, et bien plus encore.',
      startListening: 'Commencer à écouter',
      watchLive: 'Regarder en direct',
      featuredContent: 'Contenus en vedette',
      liveNow: 'En direct maintenant',
      popularPodcasts: 'Podcasts populaires',
      newReleases: 'Nouveautés',
      stats: {
        listeners: 'Auditeurs actifs',
        content: 'Heures de contenu',
        artists: 'Artistes partenaires'
      }
    },
    wo: {
      heroTitle: 'Gëm Aada bu Senegaal',
      heroSubtitle: 'Dégg, gis te yakar liggëey yu baax yu seddo ak widëyo yu Senegaal. Concert yu direct, podcast yu kese, ak yu ñépp.',
      startListening: 'Tàmbalee dégg',
      watchLive: 'Gis ci direct',
      featuredContent: 'Liggëey yu am solo',
      liveNow: 'Direct léegi',
      popularPodcasts: 'Podcast yu ñu gën bëgg',
      newReleases: 'Yu bees yi',
      stats: {
        listeners: 'Déggkat yu am solo',
        content: 'Waxtu bu liggëey',
        artists: 'Àddoona yu bokk'
      }
    }
  };

  const t = translations[language];

  const handleStartListening = () => {
    // Commencer la lecture de la première chanson
    const firstTrack = musicData[0];
    setCurrentTrack(firstTrack);
    setIsPlaying(true);
    navigate('/catalog');
  };

  const handleWatchLive = () => {
    navigate('/live');
  };

  const handleQuickNavigation = (section: string) => {
    switch (section) {
      case 'live':
        navigate('/live');
        break;
      case 'podcasts':
        navigate('/catalog');
        break;
      case 'newReleases':
        navigate('/catalog');
        break;
      case 'community':
        navigate('/artists');
        break;
      default:
        break;
    }
  };

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-sunu-dark via-sunu-gray to-background"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-sunu-green/20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 rounded-full bg-sunu-yellow/20 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 rounded-full bg-sunu-red/20 animate-float" style={{animationDelay: '4s'}}></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-sunu-green via-sunu-yellow to-sunu-red bg-clip-text text-transparent animate-fade-in">
            {t.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in" style={{animationDelay: '0.3s'}}>
            {t.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{animationDelay: '0.6s'}}>
            <Button 
              size="lg" 
              className="bg-sunu-green hover:bg-sunu-green/80 text-white text-lg px-8 py-4 animate-pulse-glow"
              onClick={handleStartListening}
            >
              <Play className="w-6 h-6 mr-2" />
              {t.startListening}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-sunu-red text-sunu-red hover:bg-sunu-red hover:text-white text-lg px-8 py-4"
              onClick={handleWatchLive}
            >
              <Radio className="w-6 h-6 mr-2" />
              {t.watchLive}
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-sunu-green rounded-full flex justify-center">
            <div className="w-1 h-3 bg-sunu-green rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-sunu-green/20 flex items-center justify-center">
                <Users className="w-8 h-8 text-sunu-green" />
              </div>
              <h3 className="text-3xl font-bold text-sunu-green mb-2">2.4M+</h3>
              <p className="text-muted-foreground">{t.stats.listeners}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-sunu-yellow/20 flex items-center justify-center">
                <Music className="w-8 h-8 text-sunu-yellow" />
              </div>
              <h3 className="text-3xl font-bold text-sunu-yellow mb-2">50K+</h3>
              <p className="text-muted-foreground">{t.stats.content}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-sunu-red/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-sunu-red" />
              </div>
              <h3 className="text-3xl font-bold text-sunu-red mb-2">1,200+</h3>
              <p className="text-muted-foreground">{t.stats.artists}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Quick Access */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
            {t.featuredContent}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card 
              className="glass-effect border-white/10 hover-scale group cursor-pointer"
              onClick={() => handleQuickNavigation('live')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-sunu-red to-sunu-yellow flex items-center justify-center group-hover:animate-pulse-glow">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{t.liveNow}</h3>
                <p className="text-muted-foreground text-sm">5 événements en cours</p>
              </CardContent>
            </Card>

            <Card 
              className="glass-effect border-white/10 hover-scale group cursor-pointer"
              onClick={() => handleQuickNavigation('podcasts')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-sunu-green to-sunu-yellow flex items-center justify-center group-hover:animate-pulse-glow">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{t.popularPodcasts}</h3>
                <p className="text-muted-foreground text-sm">120+ épisodes</p>
              </CardContent>
            </Card>

            <Card 
              className="glass-effect border-white/10 hover-scale group cursor-pointer"
              onClick={() => handleQuickNavigation('newReleases')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-sunu-yellow to-sunu-red flex items-center justify-center group-hover:animate-pulse-glow">
                  <Music className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{t.newReleases}</h3>
                <p className="text-muted-foreground text-sm">Albums de la semaine</p>
              </CardContent>
            </Card>

            <Card 
              className="glass-effect border-white/10 hover-scale group cursor-pointer"
              onClick={() => handleQuickNavigation('community')}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full sunu-gradient flex items-center justify-center group-hover:animate-pulse-glow">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">Communauté</h3>
                <p className="text-muted-foreground text-sm">Rejoignez-nous</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Sections */}
      <LiveEvents language={language} />
      <AudioCatalog language={language} />
      <PlaylistManager language={language} />
      <ArtistInterface language={language} />

      {/* Media Player */}
      {currentTrack && (
        <MediaPlayer
          title={currentTrack.title}
          artist={currentTrack.artist}
          cover={currentTrack.cover}
          audioUrl={currentTrack.audioUrl}
          isPlaying={isPlaying}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-card/50 py-12 px-4 border-t border-white/10">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-8 h-8 rounded-full sunu-gradient flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
              SunuAudio
            </h3>
          </div>
          <p className="text-muted-foreground mb-4">
            La plateforme multimédia du Sénégal
          </p>
          <p className="text-sm text-muted-foreground">
            © 2025 SunuAudio. Tous droits réservés.
          </p>
        </div>
      </footer>
    </Layout>
  );
};

export default Index;
