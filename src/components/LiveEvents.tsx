
import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Eye, Calendar, MapPin, Zap } from 'lucide-react';
import { liveEvents } from '../data/mediaContent';

interface LiveEventsProps {
  language: 'fr' | 'wo';
}

const LiveEvents: React.FC<LiveEventsProps> = ({ language }) => {
  const navigate = useNavigate();

  const translations = {
    fr: {
      title: 'Événements en Direct',
      subtitle: 'Ne manquez aucun moment des grands événements culturels',
      watchNow: 'Regarder',
      upcoming: 'À venir',
      live: 'EN DIRECT',
      viewers: 'spectateurs',
      free: 'Gratuit',
      paid: 'Payant'
    },
    wo: {
      title: 'Seen bu Direct',
      subtitle: 'Bul fàtta dara làmmiñ yu metti ci aadaa',
      watchNow: 'Gis',
      upcoming: 'Dina am',
      live: 'DIRECT',
      viewers: 'giskat',
      free: 'Mu am lu baax',
      paid: 'Fey'
    }
  };

  const t = translations[language];

  const handleWatchEvent = (event: any) => {
    if (event.isLive) {
      // Rediriger vers la page live avec l'événement spécifique
      navigate('/live', { state: { eventId: event.id } });
    } else {
      // Pour les événements à venir, rediriger vers la page live
      navigate('/live');
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveEvents.map((event) => (
            <Card key={event.id} className="group hover-scale glass-effect border-white/10 overflow-hidden">
              <div className="relative">
                <img 
                  src={event.thumbnail} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                
                {/* Live Indicator */}
                {event.isLive && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-sunu-red text-white animate-pulse-glow border-0">
                      <Zap className="w-3 h-3 mr-1" />
                      {t.live}
                    </Badge>
                  </div>
                )}

                {/* Price Badge */}
                <div className="absolute top-3 right-3">
                  <Badge variant={event.isFree ? "secondary" : "default"} className="bg-black/50 text-white border-0">
                    {event.isFree ? t.free : event.price}
                  </Badge>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    size="lg" 
                    className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-16 h-16"
                    onClick={() => handleWatchEvent(event)}
                  >
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                </div>

                {/* Viewers Counter */}
                {event.isLive && (
                  <div className="absolute bottom-3 left-3 flex items-center space-x-1 text-white text-sm bg-black/50 px-2 py-1 rounded">
                    <Eye className="w-4 h-4" />
                    <span>{event.viewers.toLocaleString()} {t.viewers}</span>
                  </div>
                )}
              </div>

              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-sunu-green transition-colors">
                  {event.title}
                </h3>
                <p className="text-muted-foreground mb-2">{event.artist}</p>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{event.startTime}</span>
                  </div>
                </div>

                <Button 
                  className={`w-full ${event.isLive 
                    ? 'bg-sunu-green hover:bg-sunu-green/80' 
                    : 'bg-sunu-yellow text-black hover:bg-sunu-yellow/80'
                  }`}
                  onClick={() => handleWatchEvent(event)}
                >
                  {event.isLive ? t.watchNow : t.upcoming}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveEvents;
