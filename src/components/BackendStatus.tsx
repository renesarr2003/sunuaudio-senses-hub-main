import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  RefreshCw, 
  Server, 
  Database,
  Wifi,
  WifiOff
} from 'lucide-react';
import { backendConnectivityService, BackendStatus } from '../services/backendConnectivity';

const BackendStatusComponent: React.FC = () => {
  const [status, setStatus] = useState<BackendStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastTest, setLastTest] = useState<Date | null>(null);

  const testConnectivity = async () => {
    setLoading(true);
    try {
      const result = await backendConnectivityService.runFullTest();
      setStatus(result);
      setLastTest(new Date());
    } catch (error) {
      console.error('Erreur lors du test de connectivité:', error);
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
            <span className="text-gray-400">Test de connectivité en cours...</span>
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
            <Server className="w-5 h-5" />
            <span>Statut du Backend</span>
            {getStatusIcon(status.isConnected)}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Connexion générale</span>
            {getStatusBadge(status.isConnected)}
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
                Tester la connectivité
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Endpoints */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Database className="w-5 h-5" />
            <span>Endpoints</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(status.endpoints).map(([endpoint, isConnected]) => (
              <div key={endpoint} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                <div className="flex items-center space-x-2">
                  {isConnected ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-500" />
                  )}
                  <span className="text-gray-300 capitalize">{endpoint}</span>
                </div>
                {getStatusBadge(isConnected)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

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

      {/* Recommandations pour les nouvelles pages */}
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Wifi className="w-5 h-5" />
            <span>Compatibilité des nouvelles pages</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Page Vidéos</span>
              {getStatusBadge(status.endpoints.videos)}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Page Bibliothèque</span>
              {getStatusBadge(status.endpoints.library && status.endpoints.users)}
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Page À propos</span>
              <Badge variant="default" className="bg-green-500">
                Prête
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions recommandées */}
      {!status.isConnected && (
        <Alert className="bg-yellow-900/20 border-yellow-500">
          <AlertCircle className="w-4 h-4 text-yellow-500" />
          <AlertDescription className="text-yellow-300">
            Le backend Django n'est pas accessible. Assurez-vous qu'il est démarré sur http://localhost:8000
          </AlertDescription>
        </Alert>
      )}

      {status.isConnected && !status.endpoints.videos && (
        <Alert className="bg-blue-900/20 border-blue-500">
          <AlertCircle className="w-4 h-4 text-blue-500" />
          <AlertDescription className="text-blue-300">
            L'endpoint /videos/ n'est pas disponible. Ajoutez-le au backend Django pour activer la page vidéos.
          </AlertDescription>
        </Alert>
      )}

      {status.isConnected && !status.endpoints.library && (
        <Alert className="bg-blue-900/20 border-blue-500">
          <AlertCircle className="w-4 h-4 text-blue-500" />
          <AlertDescription className="text-blue-300">
            L'endpoint /library/ n'est pas disponible. Ajoutez-le au backend Django pour activer la page bibliothèque.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default BackendStatusComponent; 