import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wifi, 
  WifiOff, 
  CheckCircle, 
  XCircle, 
  RefreshCw,
  Server,
  Shield,
  Music,
  CreditCard
} from 'lucide-react';
import { connectivityTestService, ConnectivityStatus } from '@/services/connectivityTest';

const ConnectivityTest: React.FC = () => {
  const [status, setStatus] = useState<ConnectivityStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runTest = async () => {
    setIsLoading(true);
    try {
      const result = await connectivityTestService.runFullTest();
      setStatus(result);
    } catch (error) {
      console.error('Erreur lors du test:', error);
      setStatus({
        frontend: true,
        backend: false,
        auth: false,
        audio: false,
        payments: false,
        error: 'Erreur lors du test de connectivité'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    runTest();
  }, []);

  const getStatusIcon = (isWorking: boolean) => {
    return isWorking ? (
      <CheckCircle className="w-5 h-5 text-green-500" />
    ) : (
      <XCircle className="w-5 h-5 text-red-500" />
    );
  };

  const getStatusBadge = (isWorking: boolean) => {
    return (
      <Badge variant={isWorking ? "default" : "destructive"}>
        {isWorking ? "Connecté" : "Déconnecté"}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Test de Connectivité</h2>
        <Button 
          onClick={runTest} 
          disabled={isLoading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          {isLoading ? 'Test en cours...' : 'Retester'}
        </Button>
      </div>

      {status && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Frontend */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Frontend</CardTitle>
              {getStatusIcon(status.frontend)}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4" />
                  <span className="text-sm">Application React</span>
                </div>
                {getStatusBadge(status.frontend)}
              </div>
            </CardContent>
          </Card>

          {/* Backend */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Backend</CardTitle>
              {getStatusIcon(status.backend)}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  <span className="text-sm">API Django</span>
                </div>
                {getStatusBadge(status.backend)}
              </div>
            </CardContent>
          </Card>

          {/* Authentification */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Authentification</CardTitle>
              {getStatusIcon(status.auth)}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm">JWT Tokens</span>
                </div>
                {getStatusBadge(status.auth)}
              </div>
            </CardContent>
          </Card>

          {/* Audio API */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Audio API</CardTitle>
              {getStatusIcon(status.audio)}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4" />
                  <span className="text-sm">Gestion Audio</span>
                </div>
                {getStatusBadge(status.audio)}
              </div>
            </CardContent>
          </Card>

          {/* Paiements */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paiements</CardTitle>
              {getStatusIcon(status.payments)}
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  <span className="text-sm">Système Paiement</span>
                </div>
                {getStatusBadge(status.payments)}
              </div>
            </CardContent>
          </Card>

          {/* Résumé */}
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle className="text-lg">Résumé de la Connectivité</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Statut Global:</span>
                  <Badge variant={
                    status.backend && status.auth && status.audio && status.payments 
                      ? "default" 
                      : "destructive"
                  }>
                    {status.backend && status.auth && status.audio && status.payments 
                      ? "Tout Connecté" 
                      : "Problèmes Détectés"}
                  </Badge>
                </div>
                
                {status.error && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      <strong>Erreur:</strong> {status.error}
                    </p>
                  </div>
                )}

                <div className="mt-4 text-sm text-muted-foreground">
                  <p><strong>URL Backend:</strong> {import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}</p>
                  <p><strong>Mode:</strong> {import.meta.env.DEV ? 'Développement' : 'Production'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Instructions de Dépannage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><strong>Si le backend n'est pas connecté:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Vérifiez que le serveur Django est démarré sur le port 8000</li>
            <li>Vérifiez que CORS est configuré dans Django</li>
            <li>Vérifiez les logs du serveur Django</li>
          </ul>
          
          <p className="mt-4"><strong>Si les APIs ne répondent pas:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Vérifiez que les migrations Django sont appliquées</li>
            <li>Vérifiez que les URLs sont correctement configurées</li>
            <li>Vérifiez les permissions d'authentification</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConnectivityTest; 