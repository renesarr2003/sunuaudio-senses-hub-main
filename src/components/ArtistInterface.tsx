
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Music, BarChart3, DollarSign, Settings, Users, Play } from 'lucide-react';

interface ArtistInterfaceProps {
  language: 'fr' | 'wo';
}

const ArtistInterface: React.FC<ArtistInterfaceProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  const translations = {
    fr: {
      title: 'Espace Artiste',
      subtitle: 'Gérez votre contenu et suivez vos performances',
      dashboard: 'Tableau de bord',
      content: 'Contenu',
      analytics: 'Analyses',
      earnings: 'Revenus',
      settings: 'Paramètres',
      upload: 'Publier',
      totalViews: 'Vues totales',
      totalEarnings: 'Revenus totaux',
      followers: 'Abonnés',
      uploadNew: 'Publier du contenu',
      recentUploads: 'Publications récentes',
      topTracks: 'Titres populaires',
      monthlyStats: 'Statistiques mensuelles',
      fcfa: 'FCFA'
    },
    wo: {
      title: 'Bés bu Àddoona',
      subtitle: 'Tëral sa liggëey te gis ngir sa jëf',
      dashboard: 'Bés bu tëral',
      content: 'Liggëey',
      analytics: 'Jàllali',
      earnings: 'Alal',
      settings: 'Yamalé',
      upload: 'Taxal',
      totalViews: 'Gis yu ñu am',
      totalEarnings: 'Alal bu ëpp',
      followers: 'Bokkkat',
      uploadNew: 'Taxal liggëey bu bees',
      recentUploads: 'Taxal yu jeex yi',
      topTracks: 'Xëtu yu ñu gën bëgg',
      monthlyStats: 'Jàllali bu weer wi',
      fcfa: 'FCFA'
    }
  };

  const t = translations[language];

  const handleUploadClick = () => {
    navigate('/artist-dashboard');
  };

  const handleContentClick = () => {
    setActiveTab('content');
  };

  const stats = {
    views: '15.2K',
    earnings: '245,000',
    followers: '1,847'
  };

  const recentUploads = [
    {
      id: 1,
      title: 'Sunset Vibes',
      type: 'Music',
      views: '3.2K',
      earnings: '25,000',
      status: 'published'
    },
    {
      id: 2,
      title: 'Morning Podcast',
      type: 'Podcast',
      views: '1.8K',
      earnings: '15,000',
      status: 'published'
    }
  ];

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

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="dashboard">
              <BarChart3 className="w-4 h-4 mr-2" />
              {t.dashboard}
            </TabsTrigger>
            <TabsTrigger value="content">
              <Music className="w-4 h-4 mr-2" />
              {t.content}
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              {t.analytics}
            </TabsTrigger>
            <TabsTrigger value="earnings">
              <DollarSign className="w-4 h-4 mr-2" />
              {t.earnings}
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              {t.settings}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass-effect border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sunu-green/20 flex items-center justify-center">
                      <Play className="w-6 h-6 text-sunu-green" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.totalViews}</p>
                      <p className="text-2xl font-bold">{stats.views}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sunu-yellow/20 flex items-center justify-center">
                      <DollarSign className="w-6 h-6 text-sunu-yellow" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.totalEarnings}</p>
                      <p className="text-2xl font-bold">{stats.earnings} {t.fcfa}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sunu-red/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-sunu-red" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t.followers}</p>
                      <p className="text-2xl font-bold">{stats.followers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle>{t.uploadNew}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button 
                  className="bg-sunu-green hover:bg-sunu-green/80 text-white"
                  onClick={handleUploadClick}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {t.upload}
                </Button>
              </CardContent>
            </Card>

            {/* Recent Uploads */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle>{t.recentUploads}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUploads.map((upload) => (
                    <div 
                      key={upload.id} 
                      className="flex items-center justify-between p-4 bg-card/30 rounded-lg cursor-pointer hover:bg-card/50 transition-colors"
                      onClick={() => navigate('/artist-dashboard')}
                    >
                      <div>
                        <h4 className="font-semibold">{upload.title}</h4>
                        <p className="text-sm text-muted-foreground">{upload.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{upload.views} vues</p>
                        <p className="text-sm text-sunu-green">{upload.earnings} {t.fcfa}</p>
                      </div>
                      <Badge variant="secondary">
                        {upload.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="text-center py-12">
              <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Gérez votre contenu</h3>
              <p className="text-muted-foreground mb-4">Publiez et gérez vos créations</p>
              <Button 
                className="bg-sunu-green hover:bg-sunu-green/80 text-white"
                onClick={handleUploadClick}
              >
                <Upload className="w-4 h-4 mr-2" />
                {t.upload}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">{t.monthlyStats}</h3>
              <p className="text-muted-foreground">Suivez vos performances en détail</p>
            </div>
          </TabsContent>

          <TabsContent value="earnings" className="space-y-6">
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Revenus et paiements</h3>
              <p className="text-muted-foreground">Gérez vos gains et retraits</p>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="text-center py-12">
              <Settings className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Paramètres du compte</h3>
              <p className="text-muted-foreground">Configurez votre profil et préférences</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ArtistInterface;
