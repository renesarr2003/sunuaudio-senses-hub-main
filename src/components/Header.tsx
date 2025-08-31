
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Search, Menu, Radio, Music, User, Globe, LogOut, Settings, CreditCard, Video, Library, Info } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface HeaderProps {
  language: 'fr' | 'wo';
  onLanguageChange: (lang: 'fr' | 'wo') => void;
}

const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const translations = {
    fr: {
      home: 'Accueil',
      live: 'Live',
      catalog: 'Catalogue', 
      playlists: 'Playlists',
      artists: 'Artistes',
      videos: 'Vidéos',
      library: 'Bibliothèque',
      about: 'À propos',
      purchases: 'Mes Achats',
      search: 'Rechercher...',
      profile: 'Profil',
      login: 'Connexion',
      logout: 'Déconnexion',
      settings: 'Paramètres',
      welcome: 'Bienvenue'
    },
    wo: {
      home: 'Kër',
      live: 'Direct',
      catalog: 'Liggëey',
      playlists: 'Playlist',
      artists: 'Àddoona',
      videos: 'Wideo',
      library: 'Tëjëf',
      about: 'Ci mbir',
      purchases: 'Ñu Jar',
      search: 'Seet...',
      profile: 'Bopp',
      login: 'Dugg',
      logout: 'Génn',
      settings: 'Paramètres',
      welcome: 'Dalal'
    }
  };

  const t = translations[language];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full sunu-gradient flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-sunu-green to-sunu-yellow bg-clip-text text-transparent">
              SunuAudio
            </h1>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`transition-colors font-medium ${
                isActive('/') 
                  ? 'text-sunu-green' 
                  : 'text-foreground hover:text-sunu-green'
              }`}
            >
              {t.home}
            </Link>
            <Link 
              to="/live" 
              className={`transition-colors font-medium flex items-center gap-2 ${
                isActive('/live') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              <Radio className="w-4 h-4" />
              {t.live}
            </Link>
            <Link 
              to="/catalog" 
              className={`transition-colors font-medium ${
                isActive('/catalog') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              {t.catalog}
            </Link>
            <Link 
              to="/playlists" 
              className={`transition-colors font-medium ${
                isActive('/playlists') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              {t.playlists}
            </Link>
            <Link 
              to="/artists" 
              className={`transition-colors font-medium ${
                isActive('/artists') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              {t.artists}
            </Link>
            <Link 
              to="/videos" 
              className={`transition-colors font-medium flex items-center gap-2 ${
                isActive('/videos') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              <Video className="w-4 h-4" />
              {t.videos}
            </Link>
            {isAuthenticated && (
              <Link 
                to="/library" 
                className={`transition-colors font-medium flex items-center gap-2 ${
                  isActive('/library') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
              >
                <Library className="w-4 h-4" />
                {t.library}
              </Link>
            )}
            <Link 
              to="/about" 
              className={`transition-colors font-medium flex items-center gap-2 ${
                isActive('/about') 
                  ? 'text-sunu-green' 
                  : 'text-muted-foreground hover:text-sunu-green'
              }`}
            >
              <Info className="w-4 h-4" />
              {t.about}
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder={t.search}
                className="pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sunu-green w-64"
              />
            </div>
            
            {/* Language Selector */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLanguageChange(language === 'fr' ? 'wo' : 'fr')}
              className="text-muted-foreground hover:text-sunu-green"
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === 'fr' ? 'FR' : 'WO'}
            </Button>

            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-sunu-green">
                    <Avatar className="w-6 h-6 mr-2">
                      <AvatarFallback className="text-xs bg-sunu-green text-white">
                        {user?.fullName?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline">{user?.fullName?.split(' ')[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.fullName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/purchases">
                      <CreditCard className="mr-2 h-4 w-4" />
                      <span>{t.purchases}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/library">
                      <Library className="mr-2 h-4 w-4" />
                      <span>{t.library}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>{t.profile}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>{t.settings}</span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t.logout}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-sunu-green">
                  <User className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">{t.login}</span>
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col space-y-3">
              <input
                type="text"
                placeholder={t.search}
                className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sunu-green"
              />
              <Link 
                to="/" 
                className={`py-2 font-medium ${
                  isActive('/') 
                    ? 'text-sunu-green' 
                    : 'text-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.home}
              </Link>
              <Link 
                to="/live" 
                className={`py-2 font-medium flex items-center gap-2 ${
                  isActive('/live') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Radio className="w-4 h-4" />
                {t.live}
              </Link>
              <Link 
                to="/catalog" 
                className={`py-2 font-medium ${
                  isActive('/catalog') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.catalog}
              </Link>
              <Link 
                to="/playlists" 
                className={`py-2 font-medium ${
                  isActive('/playlists') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.playlists}
              </Link>
              <Link 
                to="/artists" 
                className={`py-2 font-medium ${
                  isActive('/artists') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.artists}
              </Link>
              <Link 
                to="/videos" 
                className={`py-2 font-medium flex items-center gap-2 ${
                  isActive('/videos') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Video className="w-4 h-4" />
                {t.videos}
              </Link>
              {isAuthenticated && (
                <Link 
                  to="/library" 
                  className={`py-2 font-medium flex items-center gap-2 ${
                    isActive('/library') 
                      ? 'text-sunu-green' 
                      : 'text-muted-foreground hover:text-sunu-green'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Library className="w-4 h-4" />
                  {t.library}
                </Link>
              )}
              <Link 
                to="/about" 
                className={`py-2 font-medium flex items-center gap-2 ${
                  isActive('/about') 
                    ? 'text-sunu-green' 
                    : 'text-muted-foreground hover:text-sunu-green'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Info className="w-4 h-4" />
                {t.about}
              </Link>
              {isAuthenticated && (
                <Link 
                  to="/purchases" 
                  className={`py-2 font-medium flex items-center gap-2 ${
                    isActive('/purchases') 
                      ? 'text-sunu-green' 
                      : 'text-muted-foreground hover:text-sunu-green'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <CreditCard className="w-4 h-4" />
                  {t.purchases}
                </Link>
              )}
              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onLanguageChange(language === 'fr' ? 'wo' : 'fr')}
                  className="text-muted-foreground hover:text-sunu-green"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === 'fr' ? 'Français' : 'Wolof'}
                </Button>
                {isAuthenticated ? (
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="text-xs bg-sunu-green text-white">
                          {user?.fullName?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span>{user?.fullName?.split(' ')[0]}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-sunu-green"
                      onClick={logout}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {t.logout}
                    </Button>
                  </div>
                ) : (
                  <Link to="/auth">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-sunu-green">
                      <User className="w-4 h-4 mr-2" />
                      {t.login}
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
