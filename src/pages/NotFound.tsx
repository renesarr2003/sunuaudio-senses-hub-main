import React from 'react';
import Layout from '../components/Layout';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  const [language, setLanguage] = React.useState<'fr' | 'wo'>('fr');

  const translations = {
    fr: {
      title: 'Page non trouvée',
      subtitle: 'Désolé, la page que vous recherchez n\'existe pas.',
      backHome: 'Retour à l\'accueil',
      goBack: 'Retour',
      search: 'Rechercher'
    },
    wo: {
      title: 'Xët nga seetul',
      subtitle: 'Nga déggul, xët bi nga seet amul.',
      backHome: 'Dellu ci ndey',
      goBack: 'Dellu',
      search: 'Seet'
    }
  };

  const t = translations[language];

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <Card className="glass-effect border-white/10">
            <CardContent className="p-12">
              {/* 404 Animation */}
              <div className="mb-8">
                <div className="text-9xl font-bold bg-gradient-to-r from-sunu-green via-sunu-yellow to-sunu-red bg-clip-text text-transparent animate-pulse">
                  404
                </div>
              </div>

              <h1 className="text-4xl font-bold text-white mb-4">{t.title}</h1>
              <p className="text-xl text-gray-400 mb-8">{t.subtitle}</p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-sunu-green hover:bg-sunu-green/80">
                  <Link to="/">
                    <Home className="w-4 h-4 mr-2" />
                    {t.backHome}
                  </Link>
                </Button>
                
                <Button variant="outline" onClick={() => window.history.back()}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {t.goBack}
                </Button>
              </div>

              {/* Search Suggestion */}
              <div className="mt-8 p-4 bg-gray-800/50 rounded-lg">
                <h3 className="text-lg font-semibold text-white mb-2">Recherchez quelque chose ?</h3>
                <p className="text-gray-400 mb-4">Essayez de naviguer vers une page existante</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/catalog">Catalogue</Link>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/artists">Artistes</Link>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/videos">Vidéos</Link>
                  </Button>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/about">À propos</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
