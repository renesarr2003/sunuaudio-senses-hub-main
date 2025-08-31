
import React, { useState } from 'react';
import Layout from '../components/Layout';
import ArtistInterface from '../components/ArtistInterface';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Users, Music, TrendingUp, Star } from 'lucide-react';

const ArtistPage = () => {
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [searchQuery, setSearchQuery] = useState('');

  const translations = {
    fr: {
      title: 'Artistes',
      subtitle: 'Découvrez les talents musicaux du Sénégal',
      search: 'Rechercher des artistes...',
      featured: 'Artistes en vedette',
      trending: 'Tendances',
      newArtists: 'Nouveaux artistes',
      allArtists: 'Tous les artistes'
    },
    wo: {
      title: 'Àddoona',
      subtitle: 'Gëm xam-xam yu xëtu yu Senegaal',
      search: 'Seet àddoona...',
      featured: 'Àddoona yu am solo',
      trending: 'Yu dëkk',
      newArtists: 'Àddoona yu bees',
      allArtists: 'Àddoona yépp'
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

        {/* Search */}
        <div className="mb-6">
          <Input
            placeholder={t.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-gray-800 border-gray-700 text-white max-w-md"
          />
        </div>

        {/* Artist Interface Component */}
        <ArtistInterface language={language} />
      </div>
    </Layout>
  );
};

export default ArtistPage;
