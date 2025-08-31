
import React, { useState } from 'react';
import Layout from '../components/Layout';
import PlaylistManager from '../components/PlaylistManager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Filter, Music, Heart, Share2 } from 'lucide-react';

const PlaylistPage = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [searchQuery, setSearchQuery] = useState('');

  const translations = {
    fr: {
      title: 'Mes Playlists',
      subtitle: 'Organisez et découvrez vos playlists préférées',
      search: 'Rechercher des playlists...',
      createPlaylist: 'Créer une playlist',
      myPlaylists: 'Mes Playlists',
      featured: 'Playlists en vedette',
      recent: 'Récemment écoutées',
      favorites: 'Favoris'
    },
    wo: {
      title: 'Playlist yi',
      subtitle: 'Tëral te gëm playlist yi nga bëgg',
      search: 'Seet playlist...',
      createPlaylist: 'Defar playlist',
      myPlaylists: 'Playlist yi',
      featured: 'Playlist yu am solo',
      recent: 'Yu nga dégg gannaaw',
      favorites: 'Yu nga bëgg'
    }
  };

  const t = translations[language];

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{t.title}</h1>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>

        {/* Search and Actions */}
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
            <Button className="bg-sunu-green hover:bg-sunu-green/80">
              <Plus className="w-4 h-4 mr-2" />
              {t.createPlaylist}
            </Button>
          </div>
        </div>

        {/* Playlist Manager Component */}
        <PlaylistManager language={language} />
      </div>
    </Layout>
  );
};

export default PlaylistPage;
