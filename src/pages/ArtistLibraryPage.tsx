import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Play, Heart, Share2, Download, Clock, Music, Album, Users, TrendingUp,
  Calendar, Eye, Star
} from 'lucide-react';

interface Track {
  id: string;
  title: string;
  duration: string;
  plays: string;
  likes: string;
  album: string;
  genre: string;
  isLiked: boolean;
  uploadDate: string;
}

interface Album {
  id: string;
  title: string;
  tracks: number;
  duration: string;
  plays: string;
  cover: string;
  releaseDate: string;
  genre: string;
}

interface Playlist {
  id: string;
  title: string;
  tracks: number;
  duration: string;
  followers: string;
  cover: string;
  isPublic: boolean;
  createdDate: string;
}

const ArtistLibraryPage: React.FC = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const translations = {
    fr: {
      title: 'Ma Bibliothèque',
      subtitle: 'Gérez vos morceaux, albums et playlists',
      search: 'Rechercher...',
      allGenres: 'Tous les genres',
      tracks: 'Morceaux',
      albums: 'Albums',
      playlists: 'Playlists',
      createPlaylist: 'Créer une playlist',
      uploadTrack: 'Ajouter un morceau'
    },
    wo: {
      title: 'Sama Tëjëf',
      subtitle: 'Tëral sa morceau, album ak playlist',
      search: 'Seet...',
      allGenres: 'Genre yépp',
      tracks: 'Morceau',
      albums: 'Album',
      playlists: 'Playlist',
      createPlaylist: 'Defar playlist',
      uploadTrack: 'Yokk morceau'
    }
  };

  const t = translations[language];

  // Données simulées pour l'artiste
  const artistInfo = {
    name: 'DJ Solar',
    avatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop',
    followers: '125K',
    tracks: 48,
    albums: 6,
    playlists: 12,
    totalPlays: '2.5M'
  };

  const tracks: Track[] = [
    {
      id: '1',
      title: 'Sunset Vibes',
      duration: '4:32',
      plays: '125K',
      likes: '8.2K',
      album: 'Solar Collection',
      genre: 'Electronic',
      isLiked: true,
      uploadDate: '2 mois'
    },
    {
      id: '2',
      title: 'Midnight Groove',
      duration: '6:15',
      plays: '89K',
      likes: '5.4K',
      album: 'Night Sessions',
      genre: 'House',
      isLiked: false,
      uploadDate: '1 mois'
    },
    {
      id: '3',
      title: 'Ocean Waves',
      duration: '7:45',
      plays: '203K',
      likes: '12.1K',
      album: 'Nature Sounds',
      genre: 'Ambient',
      isLiked: true,
      uploadDate: '3 mois'
    }
  ];

  const albums: Album[] = [
    {
      id: '1',
      title: 'Solar Collection',
      tracks: 12,
      duration: '52:30',
      plays: '450K',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      releaseDate: '2024',
      genre: 'Electronic'
    },
    {
      id: '2',
      title: 'Night Sessions',
      tracks: 8,
      duration: '38:15',
      plays: '320K',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      releaseDate: '2023',
      genre: 'House'
    },
    {
      id: '3',
      title: 'Nature Sounds',
      tracks: 15,
      duration: '1:05:20',
      plays: '890K',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      releaseDate: '2023',
      genre: 'Ambient'
    }
  ];

  const playlists: Playlist[] = [
    {
      id: '1',
      title: 'Chill Vibes',
      tracks: 25,
      duration: '1:45:30',
      followers: '12K',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
      isPublic: true,
      createdDate: '2 mois'
    },
    {
      id: '2',
      title: 'Workout Mix',
      tracks: 18,
      duration: '1:20:15',
      followers: '8.5K',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      isPublic: true,
      createdDate: '1 mois'
    },
    {
      id: '3',
      title: 'Private Collection',
      tracks: 32,
      duration: '2:15:45',
      followers: '0',
      cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
      isPublic: false,
      createdDate: '3 mois'
    }
  ];

  const genres = ['all', 'Electronic', 'House', 'Ambient', 'Techno', 'Chill'];

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         track.album.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || track.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const toggleLike = (trackId: string) => {
    console.log('Toggle like for track:', trackId);
  };

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        {/* Artist Info Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={artistInfo.avatar} />
              <AvatarFallback className="bg-sunu-green text-white text-2xl">
                {artistInfo.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold text-white">{artistInfo.name}</h1>
              <p className="text-gray-400">{t.subtitle}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-sunu-green">{artistInfo.tracks}</div>
              <div className="text-gray-400 text-sm">Morceaux</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sunu-yellow">{artistInfo.albums}</div>
              <div className="text-gray-400 text-sm">Albums</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sunu-red">{artistInfo.playlists}</div>
              <div className="text-gray-400 text-sm">Playlists</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-sunu-green">{artistInfo.totalPlays}</div>
              <div className="text-gray-400 text-sm">Écoutes</div>
            </div>
          </div>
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

        {/* Tabs */}
        <Tabs defaultValue="tracks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tracks" className="flex items-center space-x-2">
              <Music className="w-4 h-4" />
              <span>{t.tracks}</span>
            </TabsTrigger>
            <TabsTrigger value="albums" className="flex items-center space-x-2">
              <Album className="w-4 h-4" />
              <span>{t.albums}</span>
            </TabsTrigger>
            <TabsTrigger value="playlists" className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>{t.playlists}</span>
            </TabsTrigger>
          </TabsList>

          {/* Tracks Tab */}
          <TabsContent value="tracks" className="space-y-4">
            <div className="grid gap-4">
              {filteredTracks.map((track) => (
                <Card key={track.id} className="glass-effect border-white/10">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Button size="sm" className="bg-sunu-green hover:bg-sunu-green/80 rounded-full w-10 h-10">
                          <Play className="w-4 h-4 ml-0.5" />
                        </Button>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white">{track.title}</h3>
                          <p className="text-gray-400 text-sm">{track.album}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{track.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{track.plays}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{track.likes}</span>
                        </div>
                        <Badge variant="secondary">{track.genre}</Badge>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleLike(track.id)}
                          className={track.isLiked ? 'text-red-500' : 'text-gray-400'}
                        >
                          <Heart className={`w-4 h-4 ${track.isLiked ? 'fill-current' : ''}`} />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-400">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Albums Tab */}
          <TabsContent value="albums" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {albums.map((album) => (
                <Card key={album.id} className="glass-effect border-white/10 overflow-hidden group hover:scale-105 transition-transform">
                  <div className="relative">
                    <img 
                      src={album.cover} 
                      alt={album.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="lg" className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-16 h-16">
                        <Play className="w-6 h-6 ml-1" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-white mb-2">{album.title}</h3>
                    <div className="space-y-1 text-sm text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Music className="w-4 h-4" />
                        <span>{album.tracks} morceaux</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{album.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Eye className="w-4 h-4" />
                        <span>{album.plays} écoutes</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="mt-2">{album.genre}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Playlists Tab */}
          <TabsContent value="playlists" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {playlists.map((playlist) => (
                <Card key={playlist.id} className="glass-effect border-white/10 overflow-hidden group hover:scale-105 transition-transform">
                  <div className="relative">
                    <img 
                      src={playlist.cover} 
                      alt={playlist.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="lg" className="bg-sunu-green hover:bg-sunu-green/80 text-white rounded-full w-16 h-16">
                        <Play className="w-6 h-6 ml-1" />
                      </Button>
                    </div>
                    {!playlist.isPublic && (
                      <Badge className="absolute top-2 left-2 bg-gray-700">
                        Privé
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-white mb-2">{playlist.title}</h3>
                    <div className="space-y-1 text-sm text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Music className="w-4 h-4" />
                        <span>{playlist.tracks} morceaux</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{playlist.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>{playlist.followers} abonnés</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ArtistLibraryPage; 