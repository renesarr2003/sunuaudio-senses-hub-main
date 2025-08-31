import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  Play, 
  Pause, 
  Eye, 
  DollarSign, 
  Search,
  Filter,
  Grid,
  List
} from 'lucide-react';
import { videoService, VideoTrack } from '../services/videoService';
import { useAuth } from '../contexts/AuthContext';

const VideoCatalogPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [videos, setVideos] = useState<VideoTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      setLoading(true);
      const videosData = await videoService.getAllVideos();
      setVideos(videosData);
    } catch (error) {
      console.error('Erreur lors du chargement des vidéos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoPlay = async (videoId: number) => {
    try {
      // Enregistrer la vue
      await videoService.recordVideoView(videoId);
      
      // Mettre à jour le compteur localement
      setVideos(prev => prev.map(video => 
        video.id === videoId 
          ? { ...video, view_count: video.view_count + 1 }
          : video
      ));
      
      setPlayingVideo(videoId);
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement de la vue:', error);
    }
  };

  const handlePurchase = async (videoId: number) => {
    try {
      await videoService.purchaseVideo(videoId);
      alert('Vidéo achetée avec succès !');
      loadVideos(); // Recharger pour mettre à jour is_purchased
    } catch (error) {
      console.error('Erreur lors de l\'achat:', error);
      alert('Erreur lors de l\'achat de la vidéo');
    }
  };

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.artist.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = !selectedGenre || video.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const genres = [...new Set(videos.map(video => video.genre))].filter(Boolean);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Chargement des vidéos...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Catalogue Vidéo</h1>
        <p className="text-muted-foreground">
          Découvrez et achetez des vidéos exclusives de nos artistes
        </p>
      </div>

      {/* Filtres et recherche */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-4 items-center">
          <div className="flex-1">
            <Label htmlFor="search">Rechercher</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                id="search"
                placeholder="Rechercher des vidéos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="genre">Genre</Label>
            <select
              id="genre"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="w-full p-2 border rounded-md"
            >
              <option value="">Tous les genres</option>
              {genres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Liste des vidéos */}
      {filteredVideos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Aucune vidéo trouvée</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {filteredVideos.map((video) => (
            <Card key={video.id} className="overflow-hidden">
              <div className="aspect-video bg-gray-100 relative">
                {video.thumbnail ? (
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Play className="w-12 h-12" />
                  </div>
                )}
                
                <div className="absolute top-2 right-2">
                  <Badge variant={video.is_premium ? "default" : "secondary"}>
                    {video.is_premium ? 'Premium' : 'Gratuit'}
                  </Badge>
                </div>
                
                {video.is_premium && (
                  <div className="absolute bottom-2 left-2">
                    <Badge variant="outline" className="bg-white">
                      <DollarSign className="w-3 h-3 mr-1" />
                      {video.price} FCFA
                    </Badge>
                  </div>
                )}
              </div>
              
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{video.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Par {video.artist.username}
                </p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {video.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <span>{video.duration}s</span>
                  <span>{video.resolution}</span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {video.view_count}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  {video.is_purchased ? (
                    <Button className="w-full" variant="outline">
                      <Play className="w-4 h-4 mr-2" />
                      Regarder
                    </Button>
                  ) : video.is_premium ? (
                    <Button 
                      className="w-full" 
                      onClick={() => handlePurchase(video.id)}
                      disabled={!isAuthenticated}
                    >
                      <DollarSign className="w-4 h-4 mr-2" />
                      Acheter ({video.price} FCFA)
                    </Button>
                  ) : (
                    <Button 
                      className="w-full"
                      onClick={() => handleVideoPlay(video.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Regarder
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoCatalogPage;
