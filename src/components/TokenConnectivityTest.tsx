import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  RefreshCw, 
  Shield,
  User,
  LogIn,
  UserPlus,
  RotateCcw,
  LogOut
} from 'lucide-react';
import { tokenConnectivityService, TokenConnectivityStatus } from '../services/tokenConnectivity';

const TokenConnectivityTest: React.FC = () => {
  const [status, setStatus] = useState<TokenConnectivityStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastTest, setLastTest] = useState<Date | null>(null);

  const testConnectivity = async () => {
    setLoading(true);
    try {
      const result = await tokenConnectivityService.runFullTest();
      setStatus(result);
      setLastTest(new Date());
    } catch (error) {
      console.error('Erreur lors du test de connectivité token:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    testConnectivity();
  }, []);

  const getStatusIcon = (isConnected: boolean) => {
    return isConnected ? (
      <CheckCircle className="w-5 h-5 text-green-500" />
    ) : (
      <XCircle className="w-5 h-5 text-red-500" />
    );
  };

  const getStatusBadge = (isConnected: boolean) => {
    return isConnected ? (
      <Badge variant="default" className="bg-green-500">
        Fonctionne
      </Badge>
    ) : (
      <Badge variant="destructive">
        Échoué
      </Badge>
    );
  };

  if (!status) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500 mr-2" />
            <span className="text-gray-400">Test de connectivité token en cours...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statut général */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Shield className="w-5 h-5" />
            <span>Connectivité API Token</span>
            {getStatusIcon(status.login && status.register)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Authentification générale</span>
            {getStatusBadge(status.login && status.register)}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Dernier test</span>
            <span className="text-gray-400">
              {lastTest ? lastTest.toLocaleTimeString() : 'Jamais'}
            </span>
          </div>

          <Button 
            onClick={testConnectivity} 
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Test en cours...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Tester la connectivité token
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Endpoints spécifiques */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Shield className="w-5 h-5" />
            <span>Endpoints d'Authentification</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.login)}
                <LogIn className="w-4 h-4" />
                <span className="text-gray-300">Connexion</span>
              </div>
              {getStatusBadge(status.login)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.register)}
                <UserPlus className="w-4 h-4" />
                <span className="text-gray-300">Inscription</span>
              </div>
              {getStatusBadge(status.register)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.refresh)}
                <RotateCcw className="w-4 h-4" />
                <span className="text-gray-300">Rafraîchissement</span>
              </div>
              {getStatusBadge(status.refresh)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.logout)}
                <LogOut className="w-4 h-4" />
                <span className="text-gray-300">Déconnexion</span>
              </div>
              {getStatusBadge(status.logout)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Utilisateur de test */}
      {status.testUser && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <User className="w-5 h-5" />
              <span>Utilisateur de Test</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gray-700 rounded">
                <span className="text-gray-300">Email:</span>
                <span className="text-gray-400">{status.testUser.email}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-700 rounded">
                <span className="text-gray-300">Nom:</span>
                <span className="text-gray-400">{status.testUser.fullName}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-700 rounded">
                <span className="text-gray-300">Rôle:</span>
                <Badge variant="outline" className="text-xs">
                  {status.testUser.role}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Erreurs */}
      {status.errors.length > 0 && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>Erreurs détectées</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {status.errors.map((error, index) => (
                <Alert key={index} className="bg-red-900/20 border-red-500">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <AlertDescription className="text-red-300">
                    {error}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommandations */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <AlertCircle className="w-5 h-5 text-blue-500" />
            <span>Recommandations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {!status.login && (
              <Alert className="bg-red-900/20 border-red-500">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <AlertDescription className="text-red-300">
                  L'endpoint /token/ ne fonctionne pas. Vérifiez la configuration JWT dans Django.
                </AlertDescription>
              </Alert>
            )}

            {!status.register && (
              <Alert className="bg-yellow-900/20 border-yellow-500">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <AlertDescription className="text-yellow-300">
                  L'endpoint /users/register/ ne fonctionne pas. Vérifiez les permissions.
                </AlertDescription>
              </Alert>
            )}

            {!status.refresh && (
              <Alert className="bg-yellow-900/20 border-yellow-500">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <AlertDescription className="text-yellow-300">
                  Le rafraîchissement de token ne fonctionne pas. Vérifiez la configuration JWT.
                </AlertDescription>
              </Alert>
            )}

            {status.login && status.register && status.refresh && (
              <Alert className="bg-green-900/20 border-green-500">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <AlertDescription className="text-green-300">
                  Tous les endpoints d'authentification fonctionnent correctement.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TokenConnectivityTest; 