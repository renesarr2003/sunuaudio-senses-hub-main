import React from 'react';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Music, Users, Heart, Globe, Award, Shield, Zap,
  Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube, Github
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const [language, setLanguage] = React.useState<'fr' | 'wo'>('fr');

  const translations = {
    fr: {
      title: 'À propos de SunuAudio',
      subtitle: 'La plateforme qui connecte les artistes et les auditeurs du monde entier',
      mission: 'Notre Mission',
      missionText: 'Promouvoir et préserver la richesse culturelle sénégalaise à travers la musique, en offrant une plateforme moderne pour les artistes et les auditeurs.',
      features: 'Nos Fonctionnalités',
      team: 'Notre Équipe',
      values: 'Nos Valeurs',
      contact: 'Contactez-nous',
      stats: {
        artists: 'Artistes',
        listeners: 'Auditeurs',
        countries: 'Pays',
        tracks: 'Morceaux'
      }
    },
    wo: {
      title: 'Ci mbir SunuAudio',
      subtitle: 'Platform bu bokk àddoona ak déggkat ci àdduna bi',
      mission: 'Sama Mission',
      missionText: 'Bataxal te am aada bu Senegaal ci xëtu, ci platform bu bees yu àddoona ak déggkat.',
      features: 'Liggëey yi',
      team: 'Sama Bokk',
      values: 'Sama Wér',
      contact: 'Wax ak nu',
      stats: {
        artists: 'Àddoona',
        listeners: 'Déggkat',
        countries: 'Réew',
        tracks: 'Morceau'
      }
    }
  };

  const t = translations[language];

  const features = [
    {
      icon: Music,
      title: 'Streaming Audio',
      description: 'Écoutez vos artistes préférés en haute qualité'
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Rejoignez une communauté passionnée de musique'
    },
    {
      icon: Heart,
      title: 'Découvertes',
      description: 'Découvrez de nouveaux talents et genres musicaux'
    },
    {
      icon: Globe,
      title: 'International',
      description: 'Connectez-vous avec des artistes du monde entier'
    }
  ];

  const team = [
    {
      name: 'Amadou Diallo',
      role: 'CEO & Fondateur',
      avatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop'
    },
    {
      name: 'Fatou Sall',
      role: 'Directrice Artistique',
      avatar: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop'
    },
    {
      name: 'Moussa Ba',
      role: 'Lead Développeur',
      avatar: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&h=100&fit=crop'
    }
  ];

  const stats = [
    { value: '50K+', label: t.stats.artists, icon: Music },
    { value: '2M+', label: t.stats.listeners, icon: Users },
    { value: '150+', label: t.stats.countries, icon: Globe },
    { value: '500K+', label: t.stats.tracks, icon: Heart }
  ];

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-sunu-green via-sunu-yellow to-sunu-red bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </section>

        {/* Stats Section */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="glass-effect border-white/10 text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-sunu-green/20 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-sunu-green" />
                  </div>
                  <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                  <p className="text-gray-400">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16">
          <Card className="glass-effect border-white/10">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6 text-center">{t.mission}</h2>
              <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
                {t.missionText}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">{t.features}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="glass-effect border-white/10 text-center">
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-sunu-green/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-sunu-green" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">{t.team}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="glass-effect border-white/10 text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{member.name}</h3>
                  <p className="text-gray-400">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">{t.values}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 text-sunu-green" />
                <h3 className="font-semibold text-lg mb-2">Excellence</h3>
                <p className="text-gray-400 text-sm">Nous visons l'excellence dans tout ce que nous faisons</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-sunu-yellow" />
                <h3 className="font-semibold text-lg mb-2">Confiance</h3>
                <p className="text-gray-400 text-sm">La confiance de nos utilisateurs est notre priorité</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 mx-auto mb-4 text-sunu-red" />
                <h3 className="font-semibold text-lg mb-2">Innovation</h3>
                <p className="text-gray-400 text-sm">Nous innovons constamment pour améliorer l'expérience</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">{t.contact}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 mx-auto mb-4 text-sunu-green" />
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-gray-400">contact@sunuaudio.com</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 mx-auto mb-4 text-sunu-yellow" />
                <h3 className="font-semibold mb-2">Téléphone</h3>
                <p className="text-gray-400">+33 1 23 45 67 89</p>
              </CardContent>
            </Card>
            <Card className="glass-effect border-white/10">
              <CardContent className="p-6 text-center">
                <MapPin className="w-8 h-8 mx-auto mb-4 text-sunu-red" />
                <h3 className="font-semibold mb-2">Adresse</h3>
                <p className="text-gray-400">Paris, France</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Social Media */}
        <section className="text-center">
          <h3 className="text-2xl font-bold mb-6">Suivez-nous</h3>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AboutPage; 