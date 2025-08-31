import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Play, Heart, Share2, Download, Clock, Eye } from 'lucide-react';

interface Video {
  id: string;
  title: string;
  artist: string;
  duration: string;
  views: string;
  thumbnail: string;
  artistAvatar: string;
  genre: string;
  isLiked: boolean;
  uploadDate: string;
}

const VideosPage: React.FC = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const translations = {
    fr: {
      title: 'Vidéos',
      subtitle: 'Découvrez les meilleures vidéos musicales',
      search: 'Rechercher des vidéos...',
      allGenres: 'Tous les genres',
      featured: 'En vedette',
      recent: 'Récentes',
      popular: 'Populaires'
    },
    wo: {
      title: 'Wideo',
      subtitle: 'Gëm wideo yu baax yu xëtu',
      search: 'Seet wideo...',
      allGenres: 'Genre yépp',
      featured: 'Yu am solo',
      recent: 'Yu bees',
      popular: 'Yu ñu gën bëgg'
    }
  };

  const t = translations[language];

  // Données simulées pour les vidéos
  const videos: Video[] = [
    {
      id: '1',
      title: 'Festival Teranga 2024 - Concert Complet',
      artist: 'Youssou N\'Dour',
      duration: '1:45:32',
      views: '125K',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=50&h=50&fit=crop',
      genre: 'Electronic',
      isLiked: true,
      uploadDate: '2 jours'
    },
    {
      id: '2',
      title: 'Mbalax Session Live',
      artist: 'DJ Solar',
      duration: '45:20',
      views: '89K',
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=50&h=50&fit=crop',
      genre: 'House',
      isLiked: false,
      uploadDate: '1 semaine'
    },
    {
      id: '3',
      title: 'Afrobeat Mix 2024',
      artist: 'Afro Vibes',
      duration: '1:20:15',
      views: '203K',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=50&h=50&fit=crop',
      genre: 'Acoustic',
      isLiked: true,
      uploadDate: '3 jours'
    },
    {
      id: '4',
      title: 'Hip-Hop Sénégalais',
      artist: 'Rap Crew',
      duration: '32:45',
      views: '67K',
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=50&h=50&fit=crop',
      genre: 'Hip-Hop',
      isLiked: false,
      uploadDate: '5 jours'
    },
    {
      id: '5',
      title: 'Ambient Music Session',
      artist: 'Chill Beats',
      duration: '2:15:30',
      views: '145K',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=50&h=50&fit=crop',
      genre: 'Ambient',
      isLiked: true,
      uploadDate: '1 jour'
    },
    {
      id: '6',
      title: 'Rock Fusion Live',
      artist: 'Rock Band',
      duration: '58:20',
      views: '92K',
      thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=225&fit=crop',
      artistAvatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=50&h=50&fit=crop',
      genre: 'Rock',
      isLiked: false,
      uploadDate: '4 jours'
    }
  ];

  const genres = ['all', 'Electronic', 'House', 'Acoustic', 'Hip-Hop', 'Ambient', 'Rock'];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.artist.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || video.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const toggleLike = (videoId: string) => {
    console.log('Toggle like for video:', videoId);
  };

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{t.title}</h1>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre === 'all' ? t.allGenres : genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <Card key={video.id} className="glass-effect border-white/10 overflow-hidden group hover:scale-105 transition-transform">
              <div className="relative">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="lg" className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-16 h-16">
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                </div>

                {/* Duration Badge */}
                <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                  <Clock className="w-3 h-3 mr-1" />
                  {video.duration}
                </Badge>
              </div>

              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={video.artistAvatar} />
                    <AvatarFallback className="bg-sunu-green text-white">
                      {video.artist.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">{video.artist}</p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Eye className="w-3 h-3" />
                        <span>{video.views}</span>
                      </div>
                      <span>{video.uploadDate}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleLike(video.id)}
                      className={`p-2 ${video.isLiked ? 'text-red-500' : 'text-gray-400'}`}
                    >
                      <Heart className={`w-4 h-4 ${video.isLiked ? 'fill-current' : ''}`} />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2 text-gray-400">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2 text-gray-400">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <Badge variant="secondary" className="text-xs">
                    {video.genre}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No videos found */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">Aucune vidéo trouvée</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default VideosPage; 