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
  Music,
  CreditCard,
  ShoppingCart,
  Shield,
  Database
} from 'lucide-react';
import { catalogConnectivityService, CatalogConnectivityStatus } from '../services/catalogConnectivity';

const CatalogConnectivityTest: React.FC = () => {
  const [status, setStatus] = useState<CatalogConnectivityStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastTest, setLastTest] = useState<Date | null>(null);

  const testConnectivity = async () => {
    setLoading(true);
    try {
      const result = await catalogConnectivityService.runFullTest();
      setStatus(result);
      setLastTest(new Date());
    } catch (error) {
      console.error('Erreur lors du test de connectivité catalogue:', error);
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
        Connecté
      </Badge>
    ) : (
      <Badge variant="destructive">
        Déconnecté
      </Badge>
    );
  };

  if (!status) {
    return (
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <RefreshCw className="w-6 h-6 animate-spin text-blue-500 mr-2" />
            <span className="text-gray-400">Test de connectivité catalogue en cours...</span>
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
            <Music className="w-5 h-5" />
            <span>Connectivité Catalogue</span>
            {getStatusIcon(status.audio && status.payments && status.purchases)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Connexion générale</span>
            {getStatusBadge(status.audio && status.payments && status.purchases)}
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
                Tester la connectivité catalogue
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Endpoints spécifiques */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Database className="w-5 h-5" />
            <span>Endpoints Catalogue</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.audio)}
                <span className="text-gray-300">Audio API</span>
              </div>
              {getStatusBadge(status.audio)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.payments)}
                <span className="text-gray-300">Paiements</span>
              </div>
              {getStatusBadge(status.payments)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.purchases)}
                <span className="text-gray-300">Achats</span>
              </div>
              {getStatusBadge(status.purchases)}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status.auth)}
                <span className="text-gray-300">Authentification</span>
              </div>
              {getStatusBadge(status.auth)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Données audio */}
      {status.audioData.length > 0 && (
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <Music className="w-5 h-5" />
              <span>Données Audio ({status.audioData.length} titres)</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {status.audioData.slice(0, 3).map((track: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-700 rounded">
                  <div className="flex items-center space-x-2">
                    <Music className="w-4 h-4 text-green-500" />
                    <span className="text-gray-300">{track.title}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {track.artist?.email || 'Artiste inconnu'}
                  </Badge>
                </div>
              ))}
              {status.audioData.length > 3 && (
                <div className="text-center text-gray-400 text-sm">
                  +{status.audioData.length - 3} autres titres
                </div>
              )}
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
            {!status.audio && (
              <Alert className="bg-red-900/20 border-red-500">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <AlertDescription className="text-red-300">
                  L'endpoint /audio/ n'est pas accessible. Vérifiez la configuration du backend.
                </AlertDescription>
              </Alert>
            )}

            {!status.payments && (
              <Alert className="bg-yellow-900/20 border-yellow-500">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <AlertDescription className="text-yellow-300">
                  L'endpoint /payments/ n'est pas accessible. Les fonctionnalités de paiement ne fonctionneront pas.
                </AlertDescription>
              </Alert>
            )}

            {!status.purchases && (
              <Alert className="bg-yellow-900/20 border-yellow-500">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <AlertDescription className="text-yellow-300">
                  L'endpoint /purchases/ n'est pas accessible. L'historique des achats ne sera pas disponible.
                </AlertDescription>
              </Alert>
            )}

            {status.audio && status.payments && status.purchases && (
              <Alert className="bg-green-900/20 border-green-500">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <AlertDescription className="text-green-300">
                  Tous les endpoints du catalogue sont accessibles. La page fonctionne correctement.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CatalogConnectivityTest; 