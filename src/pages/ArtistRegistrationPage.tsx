import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Mail, Lock, User, Eye, EyeOff, Phone, Music, CheckCircle } from 'lucide-react';
import { artistService } from '../services/artistService';

const ArtistRegistrationPage = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    password_confirm: '',
    phone: '',
    biography: ''
  });

  const translations = {
    fr: {
      title: 'Inscription Artiste',
      subtitle: 'Rejoignez la communauté des artistes SunuAudio',
      email: 'Email',
      username: 'Nom d\'artiste',
      password: 'Mot de passe',
      confirmPassword: 'Confirmer le mot de passe',
      phone: 'Téléphone',
      biography: 'Biographie',
      register: 'S\'inscrire comme artiste',
      emailPlaceholder: 'Entrez votre email',
      usernamePlaceholder: 'Entrez votre nom d\'artiste',
      passwordPlaceholder: 'Entrez votre mot de passe',
      confirmPasswordPlaceholder: 'Confirmez votre mot de passe',
      phonePlaceholder: 'Entrez votre numéro de téléphone',
      biographyPlaceholder: 'Parlez-nous de vous et de votre musique...',
      passwordMismatch: 'Les mots de passe ne correspondent pas',
      registrationSuccess: 'Compte artiste créé avec succès !',
      registrationError: 'Erreur lors de l\'inscription',
      backToLogin: 'Retour à la connexion'
    },
    wo: {
      title: 'Sos Àddoona',
      subtitle: 'Bokk ci àddoona yi SunuAudio',
      email: 'Email',
      username: 'Tur bu àddoona',
      password: 'Parool',
      confirmPassword: 'Tëral parool',
      phone: 'Telefoon',
      biography: 'Biographie',
      register: 'Sos ci àddoona',
      emailPlaceholder: 'Taxal sa email',
      usernamePlaceholder: 'Taxal sa tur bu àddoona',
      passwordPlaceholder: 'Taxal sa parool',
      confirmPasswordPlaceholder: 'Tëral sa parool',
      phonePlaceholder: 'Taxal sa telefoon',
      biographyPlaceholder: 'Wax nu ci yaw ak sa xëtu...',
      passwordMismatch: 'Parool yi doo tëral',
      registrationSuccess: 'Compte àddoona sos na baax !',
      registrationError: 'Gëm ci sos',
      backToLogin: 'Dellu ci seet'
    }
  };

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (formData.password !== formData.password_confirm) {
      setError(t.passwordMismatch);
      return;
    }

    setIsLoading(true);

    try {
      const artistData = {
        user: {
          email: formData.email,
          username: formData.username,
          password: formData.password,
          phone: formData.phone
        },
        artist: {
          biography: formData.biography,
          social_media: {}
        }
      };

      await artistService.registerArtist(artistData);
      setSuccess(t.registrationSuccess);
      
      setTimeout(() => {
        navigate('/auth');
      }, 3000);

    } catch (err: any) {
      console.log('❌ Erreur d\'inscription:', err);
      
      if (err.response?.data?.details) {
        // Erreurs de validation détaillées du backend
        const details = err.response.data.details;
        let errorMessage = '';
        
        if (details.email && details.email.includes('existe déjà')) {
          errorMessage = '❌ Cet email est déjà utilisé. Veuillez utiliser un autre email ou vous connecter.';
        } else if (details.username && details.username.includes('existe déjà')) {
          errorMessage = '❌ Ce nom d\'utilisateur est déjà pris. Veuillez en choisir un autre.';
        } else if (details.password) {
          errorMessage = `❌ Erreur de mot de passe: ${details.password.join(', ')}`;
        } else {
          // Afficher toutes les erreurs de validation
          const allErrors = Object.values(details).flat();
          errorMessage = `❌ Erreurs de validation:\n${allErrors.join('\n')}`;
        }
        
        setError(errorMessage);
      } else if (err.response?.data?.error) {
        setError(`❌ ${err.response.data.error}`);
      } else if (err.message) {
        setError(`❌ ${err.message}`);
      } else {
        setError(`❌ ${t.registrationError}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <Layout language={language} onLanguageChange={setLanguage}>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">{success}</h1>
            <p className="text-gray-400">Redirection vers la page de connexion...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout language={language} onLanguageChange={setLanguage}>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">{t.title}</h1>
            <p className="text-gray-400">{t.subtitle}</p>
          </div>

          <Card className="glass-effect border-white/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-6 h-6 text-sunu-green" />
                {t.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t.email}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username">{t.username}</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="username"
                      type="text"
                      placeholder={t.usernamePlaceholder}
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t.phone}</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={t.phonePlaceholder}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{t.password}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t.passwordPlaceholder}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="pl-10 pr-10 bg-gray-800 border-gray-700 text-white"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password_confirm">{t.confirmPassword}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      id="password_confirm"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder={t.confirmPasswordPlaceholder}
                      value={formData.password_confirm}
                      onChange={(e) => setFormData({...formData, password_confirm: e.target.value})}
                      className="pl-10 pr-10 bg-gray-800 border-gray-700 text-white"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="biography">{t.biography}</Label>
                  <Textarea
                    id="biography"
                    placeholder={t.biographyPlaceholder}
                    value={formData.biography}
                    onChange={(e) => setFormData({...formData, biography: e.target.value})}
                    className="bg-gray-800 border-gray-700 text-white"
                    rows={3}
                  />
                </div>

                {error && (
                  <Alert variant="destructive" className="border-red-500 bg-red-900/20">
                    <AlertDescription className="text-red-200 whitespace-pre-line">
                      {error}
                    </AlertDescription>
                    {error.includes('email est déjà utilisé') && (
                      <div className="mt-3 pt-3 border-t border-red-400">
                        <p className="text-red-200 text-sm mb-2">💡 Suggestions :</p>
                        <ul className="text-red-200 text-sm space-y-1">
                          <li>• Utilisez un autre email</li>
                          <li>• Connectez-vous si vous avez déjà un compte</li>
                          <li>• Vérifiez votre email pour les caractères spéciaux</li>
                        </ul>
                      </div>
                    )}
                  </Alert>
                )}

                <div className="flex gap-4">
                  <Button 
                    type="submit" 
                    className="flex-1 bg-sunu-green hover:bg-sunu-green/80"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Création...' : t.register}
                  </Button>

                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => navigate('/auth')}
                    className="border-sunu-yellow text-sunu-yellow hover:bg-sunu-yellow/10"
                  >
                    {t.backToLogin}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default ArtistRegistrationPage;
