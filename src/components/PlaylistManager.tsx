
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PlaylistCreator from './PlaylistCreator';
import { Play, Plus, Heart, Music, Shuffle, MoreVertical } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PlaylistManagerProps {
  language: 'fr' | 'wo';
}

interface Playlist {
  id: number;
  name: string;
  tracks: number;
  duration: string;
  cover: string;
  isPublic: boolean;
  description?: string;
  tags?: string[];
  createdAt?: string;
}

const PlaylistManager: React.FC<PlaylistManagerProps> = ({ language }) => {
  const [playlists, setPlaylists] = useState<Playlist[]>([
    {
      id: 1,
      name: 'Mes favoris',
      tracks: 15,
      duration: '1h 24min',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      isPublic: true,
      description: 'Mes titres préférés',
      tags: ['favoris', 'personnel']
    },
    {
      id: 2,
      name: 'Détente',
      tracks: 8,
      duration: '32min',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      isPublic: false,
      description: 'Musique pour se détendre',
      tags: ['détente', 'chill']
    },
    {
      id: 3,
      name: 'Workout',
      tracks: 22,
      duration: '1h 45min',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      isPublic: true,
      description: 'Playlist pour l\'entraînement',
      tags: ['sport', 'énergie']
    }
  ]);

  const [showCreator, setShowCreator] = useState(false);
  const { toast } = useToast();

  const translations = {
    fr: {
      title: 'Mes Playlists',
      subtitle: 'Organisez votre musique comme vous l\'aimez',
      createPlaylist: 'Créer une playlist',
      play: 'Écouter',
      tracks: 'titres',
      public: 'Publique',
      private: 'Privée',
      shuffle: 'Aléatoire',
      myPlaylists: 'Mes playlists personnelles',
      playlistCreated: 'Playlist créée avec succès !',
      playlistError: 'Erreur lors de la création de la playlist',
      noPlaylists: 'Aucune playlist créée',
      createFirst: 'Créez votre première playlist'
    },
    wo: {
      title: 'Sama Playlist',
      subtitle: 'Tabataal sa xëtu ngir sa bëgg-bëgg',
      createPlaylist: 'Sos playlist bu bees',
      play: 'Dëgg',
      tracks: 'xëtu',
      public: 'Bu nekk ci biir',
      private: 'Bu sutur',
      shuffle: 'Yàggul',
      myPlaylists: 'Sama playlist yu tool',
      playlistCreated: 'Playlist sos na ak succès !',
      playlistError: 'Erreur ci sos playlist bi',
      noPlaylists: 'Playlist du nekk',
      createFirst: 'Sos sa playlist bu njëkk'
    }
  };

  const t = translations[language];

  const handleCreatePlaylist = (newPlaylist: Playlist) => {
    try {
      setPlaylists(prev => [newPlaylist, ...prev]);
      toast({
        title: "Succès",
        description: t.playlistCreated,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: t.playlistError,
        variant: "destructive",
      });
    }
  };

  const handlePlayPlaylist = (playlist: Playlist) => {
    console.log('Playing playlist:', playlist.name);
    toast({
      title: "Lecture",
      description: `Lecture de "${playlist.name}"`,
      variant: "default",
    });
    // Ici on peut ajouter la logique pour jouer la playlist
  };

  const handleShufflePlaylist = (playlist: Playlist) => {
    console.log('Shuffling playlist:', playlist.name);
    toast({
      title: "Lecture aléatoire",
      description: `Lecture aléatoire de "${playlist.name}"`,
      variant: "default",
    });
  };

  const handleLikePlaylist = (playlist: Playlist) => {
    console.log('Liking playlist:', playlist.name);
    toast({
      title: "Ajouté aux favoris",
      description: `"${playlist.name}" ajouté aux favoris`,
      variant: "default",
    });
  };

  return (
    <section className="py-16 px-4 bg-card/10">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <Button 
            className="bg-sunu-green hover:bg-sunu-green/80 text-white"
            onClick={() => setShowCreator(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            {t.createPlaylist}
          </Button>
        </div>

        {playlists.length === 0 ? (
          <div className="text-center py-12">
            <Music className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">{t.noPlaylists}</h3>
            <p className="text-muted-foreground mb-4">{t.createFirst}</p>
            <Button 
              className="bg-sunu-green hover:bg-sunu-green/80 text-white"
              onClick={() => setShowCreator(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              {t.createPlaylist}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map((playlist) => (
              <Card key={playlist.id} className="group hover-scale glass-effect border-white/10 overflow-hidden">
                <div className="relative">
                  <img 
                    src={playlist.cover} 
                    alt={playlist.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  <Badge 
                    className={`absolute top-3 right-3 ${
                      playlist.isPublic 
                        ? 'bg-sunu-green text-white' 
                        : 'bg-sunu-gray text-white'
                    }`}
                  >
                    {playlist.isPublic ? t.public : t.private}
                  </Badge>

                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-2">
                      <Button 
                        size="lg" 
                        className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-14 h-14"
                        onClick={() => handlePlayPlaylist(playlist)}
                      >
                        <Play className="w-6 h-6 ml-1" />
                      </Button>
                      <Button 
                        size="lg" 
                        variant="outline" 
                        className="bg-white/20 border-white/30 text-white rounded-full w-14 h-14"
                        onClick={() => handleShufflePlaylist(playlist)}
                      >
                        <Shuffle className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg group-hover:text-sunu-green transition-colors">
                      {playlist.name}
                    </h3>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  {playlist.description && (
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {playlist.description}
                    </p>
                  )}
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1">
                      <Music className="w-4 h-4" />
                      <span>{playlist.tracks} {t.tracks}</span>
                    </div>
                    <span>{playlist.duration}</span>
                  </div>

                  {playlist.tags && playlist.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {playlist.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {playlist.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{playlist.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-sunu-green hover:bg-sunu-green/80 text-white"
                      onClick={() => handlePlayPlaylist(playlist)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {t.play}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      className="border-sunu-red text-sunu-red hover:bg-sunu-red hover:text-white"
                      onClick={() => handleLikePlaylist(playlist)}
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Create New Playlist Card */}
            <Card 
              className="group hover-scale glass-effect border-white/10 border-dashed cursor-pointer"
              onClick={() => setShowCreator(true)}
            >
              <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-full bg-sunu-green/20 flex items-center justify-center mb-4 group-hover:bg-sunu-green/30 transition-colors">
                  <Plus className="w-8 h-8 text-sunu-green" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{t.createPlaylist}</h3>
                <p className="text-muted-foreground text-sm">Créez une nouvelle playlist personnalisée</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Playlist Creator Modal */}
        <PlaylistCreator
          isOpen={showCreator}
          onClose={() => setShowCreator(false)}
          language={language}
          onCreatePlaylist={handleCreatePlaylist}
        />
      </div>
    </section>
  );
};

export default PlaylistManager;
