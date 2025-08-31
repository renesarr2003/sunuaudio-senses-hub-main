
import React, { useState } from 'react';
import Layout from '../components/Layout';
import LiveEvents from '../components/LiveEvents';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Users, Calendar, MapPin, Star } from 'lucide-react';

const LivePage = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');

  const translations = {
    fr: {
      title: 'Événements en Direct',
      subtitle: 'Vivez l\'expérience culturelle sénégalaise en temps réel',
      liveNow: 'En direct maintenant',
      upcoming: 'Événements à venir',
      featured: 'À la une',
      joinNow: 'Rejoindre',
      setReminder: 'Rappel',
      viewers: 'spectateurs'
    },
    wo: {
      title: 'Seen bu Direct',
      subtitle: 'Yakar seen yi ci waxtu wu jaadu yi',
      liveNow: 'Direct léegi',
      upcoming: 'Seen yi dina am',
      featured: 'Yu am solo',
      joinNow: 'Bokk',
      setReminder: 'Fàttali ma',
      viewers: 'giskat'
    }
  };

  const t = translations[language];

  const featuredEvent = {
    id: 1,
    title: 'Festival Teranga 2024',
    artist: 'Youssou N\'Dour & Guests',
    venue: 'Grand Théâtre National',
    viewers: 15420,
    isLive: true,
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop',
    description: 'Le plus grand événement musical de l\'année au Sénégal'
  };

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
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

      {/* Featured Live Event */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">{t.featured}</h2>
          
          <Card className="glass-effect border-white/10 overflow-hidden max-w-4xl mx-auto">
            <div className="relative">
              <img 
                src={featuredEvent.thumbnail} 
                alt={featuredEvent.title}
                className="w-full h-64 md:h-96 object-cover"
              />
              
              <Badge className="absolute top-4 left-4 bg-sunu-red text-white animate-pulse-glow">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                {t.liveNow}
              </Badge>

              <div className="absolute bottom-4 left-4 flex items-center space-x-2 text-white">
                <Users className="w-5 h-5" />
                <span className="text-lg font-semibold">{featuredEvent.viewers.toLocaleString()} {t.viewers}</span>
              </div>

              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Button size="lg" className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-20 h-20 text-lg">
                  <Play className="w-8 h-8 ml-1" />
                </Button>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">{featuredEvent.title}</h3>
                <p className="text-lg text-muted-foreground mb-2">{featuredEvent.artist}</p>
                <p className="text-muted-foreground mb-4">{featuredEvent.description}</p>
                
                <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{featuredEvent.venue}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-sunu-yellow fill-current" />
                    <span>Événement premium</span>
                  </div>
                </div>

                <Button size="lg" className="bg-sunu-green hover:bg-sunu-green/80 text-white px-8">
                  {t.joinNow}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Live Events Section */}
      <LiveEvents language={language} />
    </Layout>
  );
};

export default LivePage;
