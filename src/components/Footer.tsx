import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Music, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube, 
  Github,
  Heart,
  Users,
  Globe
} from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo et Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full sunu-gradient flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
                SunuAudio
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La plateforme qui connecte les artistes et les auditeurs du monde entier. 
              Découvrez de nouveaux talents et partagez votre passion pour la musique.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sunu-green transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Rapide */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Navigation</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Accueil
              </Link>
              <Link to="/catalog" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Catalogue
              </Link>
              <Link to="/artists" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Artistes
              </Link>
              <Link to="/videos" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Vidéos
              </Link>
              <Link to="/playlists" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Playlists
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-sunu-green transition-colors">
                À propos
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Support</h4>
            <div className="space-y-2">
              <Link to="/connectivity" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Statut du service
              </Link>
              <a href="#" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Centre d'aide
              </a>
              <a href="#" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Contact
              </a>
              <a href="#" className="block text-gray-400 hover:text-sunu-green transition-colors">
                FAQ
              </a>
              <a href="#" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Conditions d'utilisation
              </a>
              <a href="#" className="block text-gray-400 hover:text-sunu-green transition-colors">
                Politique de confidentialité
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-sunu-green" />
                <span className="text-gray-400 text-sm">contact@sunuaudio.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-sunu-green" />
                <span className="text-gray-400 text-sm">+221 77 816 71 26</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-sunu-green" />
                <span className="text-gray-400 text-sm">Dakar, Senegaal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <Heart className="w-4 h-4 text-red-500" />
              <span>Fait avec amour pour la musique et la Culture Senegaal</span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>50K+ Artistes</span>
              </div>
              <div className="flex items-center space-x-1">
                <Globe className="w-4 h-4" />
                <span>150+ Pays</span>
              </div>
            </div>
            
            <div className="text-gray-400 text-sm">
              © {currentYear} SunuAudio. Tous droits réservés.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 