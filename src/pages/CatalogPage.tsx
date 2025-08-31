
import React, { useState } from 'react';
import Layout from '../components/Layout';
import AudioCatalog from '../components/AudioCatalog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Play, Heart, Share2, Download } from 'lucide-react';

const CatalogPage = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const translations = {
    fr: {
      title: 'Catalogue Audio',
      subtitle: 'Découvrez des milliers de morceaux et podcasts',
      search: 'Rechercher...',
      allGenres: 'Tous les genres',
      featured: 'En vedette',
      newReleases: 'Nouveautés',
      popular: 'Populaire',
      trending: 'Tendances'
    },
    wo: {
      title: 'Liggëey Audio',
      subtitle: 'Gëm millier yu morceau ak podcast',
      search: 'Seet...',
      allGenres: 'Genre yépp',
      featured: 'Yu am solo',
      newReleases: 'Yu bees yi',
      popular: 'Yu ñu gën bëgg',
      trending: 'Yu dëkk'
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
              <option value="all">{t.allGenres}</option>
              <option value="mbalax">Mbalax</option>
              <option value="afrobeat">Afrobeat</option>
              <option value="hip-hop">Hip-Hop</option>
              <option value="reggae">Reggae</option>
              <option value="jazz">Jazz</option>
              <option value="traditional">Traditionnel</option>
            </select>
          </div>
        </div>

        {/* Audio Catalog Component */}
        <AudioCatalog language={language} />
      </div>
    </Layout>
  );
};

export default CatalogPage;
