
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Mail, Lock, User, Eye, EyeOff, Phone, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const AuthPage = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<'fr' | 'wo'>('fr');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { login, register, isLoading, isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: '',
    phone: ''
  });

  const translations = {
    fr: {
      title: 'Connexion',
      subtitle: 'Accédez à votre compte SunuAudio',
      login: 'Se connecter',
      register: 'S\'inscrire',
      email: 'Email',
      password: 'Mot de passe',
      username: 'Nom complet',
      confirmPassword: 'Confirmer le mot de passe',
      phone: 'Téléphone',
      forgotPassword: 'Mot de passe oublié ?',
      noAccount: 'Pas de compte ?',
      hasAccount: 'Déjà un compte ?',
      createAccount: 'Créer un compte',
      loginToAccount: 'Se connecter',
      emailPlaceholder: 'Entrez votre email',
      passwordPlaceholder: 'Entrez votre mot de passe',
      usernamePlaceholder: 'Entrez votre nom complet',
      confirmPasswordPlaceholder: 'Confirmez votre mot de passe',
      phonePlaceholder: 'Entrez votre numéro de téléphone',
      passwordMismatch: 'Les mots de passe ne correspondent pas',
      registrationSuccess: 'Compte créé avec succès !',
      loginSuccess: 'Connexion réussie !',
      loginError: 'Email ou mot de passe incorrect',
      registrationError: 'Erreur lors de l\'inscription'
    },
    wo: {
      title: 'Seet',
      subtitle: 'Gis sa compte SunuAudio',
      login: 'Seet',
      register: 'Sos',
      email: 'Email',
      password: 'Parool',
      username: 'Tur bu jëfandikukat',
      confirmPassword: 'Tëral parool',
      phone: 'Telefoon',
      forgotPassword: 'Parool nga xamul ?',
      noAccount: 'Amul compte ?',
      hasAccount: 'Am na compte ?',
      createAccount: 'Sos compte',
      loginToAccount: 'Seet',
      emailPlaceholder: 'Taxal sa email',
      passwordPlaceholder: 'Taxal sa parool',
      usernamePlaceholder: 'Taxal sa tur bu jëfandikukat',
      confirmPasswordPlaceholder: 'Tëral sa parool',
      phonePlaceholder: 'Taxal sa telefoon',
      passwordMismatch: 'Parool yi doo tëral',
      registrationSuccess: 'Compte sos na baax !',
      loginSuccess: 'Seet na baax !',
      loginError: 'Email walla parool bu gëm',
      registrationError: 'Gëm ci sos'
    }
  };

  const t = translations[language];

  // Rediriger si l'utilisateur est déjà connecté
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  // Effet pour gérer l'affichage du message de succès et la redirection
  useEffect(() => {
    if (success && !showSuccessMessage) {
      setShowSuccessMessage(true);
      // Afficher le message de succès pendant 2 secondes puis rediriger
      setTimeout(() => {
        navigate('/');
      }, 2000);
    }
  }, [success, showSuccessMessage, navigate]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string): boolean => {
    return password.length >= 8;
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\+?[0-9\s\-\(\)]{8,}$/;
    return phoneRegex.test(phone);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (!loginData.email || !loginData.password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    if (!validateEmail(loginData.email)) {
      setError('Veuillez entrer un email valide');
      return;
    }

    try {
      const success = await login(loginData.email, loginData.password);
      if (success) {
        setSuccess(t.loginSuccess);
        setError(null);
        // Reset form
        setLoginData({ email: '', password: '' });
      } else {
        setError(t.loginError);
        setSuccess(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.loginError);
      setSuccess(null);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Validation
    if (!registerData.username || !registerData.email || !registerData.password || !registerData.password_confirm) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    if (!validateEmail(registerData.email)) {
      setError('Veuillez entrer un email valide');
      return;
    }

    if (!validatePassword(registerData.password)) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    if (registerData.password !== registerData.password_confirm) {
      setError(t.passwordMismatch);
      return;
    }

    if (registerData.phone && !validatePhone(registerData.phone)) {
      setError('Veuillez entrer un numéro de téléphone valide');
      return;
    }

    try {
      const success = await register({
        fullName: registerData.username,
        email: registerData.email,
        password: registerData.password,
        password_confirm: registerData.password_confirm,
        phone: registerData.phone || ''
      });
      
      if (success) {
        setSuccess(t.registrationSuccess);
        setError(null);
        // Reset form
        setRegisterData({
          username: '',
          email: '',
          password: '',
          password_confirm: '',
          phone: ''
        });
      } else {
        setError(t.registrationError);
        setSuccess(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t.registrationError);
      setSuccess(null);
    }
  };

  // Afficher un message de succès plein écran si l'authentification a réussi
  if (showSuccessMessage && success) {
    return (
      <Layout language={language} onLanguageChange={setLanguage}>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="mb-6">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">{success}</h1>
              <p className="text-gray-400">Redirection en cours...</p>
            </div>
            <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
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
            <CardContent className="p-6">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">{t.login}</TabsTrigger>
                  <TabsTrigger value="register">{t.register}</TabsTrigger>
                </TabsList>

                {/* Login Tab */}
                <TabsContent value="login" className="space-y-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">{t.email}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder={t.emailPlaceholder}
                          value={loginData.email}
                          onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                          className="pl-10 bg-gray-800 border-gray-700 text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="login-password">{t.password}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder={t.passwordPlaceholder}
                          value={loginData.password}
                          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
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

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full bg-sunu-green hover:bg-sunu-green/80"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Connexion...' : t.loginToAccount}
                    </Button>
                  </form>
                </TabsContent>

                {/* Register Tab */}
                <TabsContent value="register" className="space-y-4">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="register-username">{t.username}</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="register-username"
                          type="text"
                          placeholder={t.usernamePlaceholder}
                          value={registerData.username}
                          onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                          className="pl-10 bg-gray-800 border-gray-700 text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-email">{t.email}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="register-email"
                          type="email"
                          placeholder={t.emailPlaceholder}
                          value={registerData.email}
                          onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                          className="pl-10 bg-gray-800 border-gray-700 text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-phone">{t.phone}</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="register-phone"
                          type="tel"
                          placeholder={t.phonePlaceholder}
                          value={registerData.phone}
                          onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                          className="pl-10 bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="register-password">{t.password}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="register-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder={t.passwordPlaceholder}
                          value={registerData.password}
                          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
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
                      <Label htmlFor="register-confirm-password">{t.confirmPassword}</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          id="register-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder={t.confirmPasswordPlaceholder}
                          value={registerData.password_confirm}
                          onChange={(e) => setRegisterData({ ...registerData, password_confirm: e.target.value })}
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

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full bg-sunu-green hover:bg-sunu-green/80"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Création...' : t.createAccount}
                    </Button>

                    <div className="text-center pt-4 border-t border-gray-700">
                      <p className="text-gray-400 mb-2">Vous êtes un artiste ?</p>
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => navigate('/artist-registration')}
                        className="w-full border-sunu-yellow text-sunu-yellow hover:bg-sunu-yellow/10"
                      >
                        S'inscrire comme artiste
                      </Button>
                    </div>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default AuthPage;
