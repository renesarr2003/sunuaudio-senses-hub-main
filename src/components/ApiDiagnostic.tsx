import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AlertCircle, CheckCircle, Loader2, Wifi, WifiOff } from 'lucide-react';
import { apiTestService } from '../services/apiTest';

interface ApiTestResult {
  endpoint: string;
  success: boolean;
  status?: number;
  message: string;
  data?: any;
}

const ApiDiagnostic: React.FC = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<{
    connectivity: ApiTestResult;
    auth: ApiTestResult;
    endpoints: ApiTestResult[];
    summary: string;
  } | null>(null);

  const runDiagnostic = async () => {
    setIsTesting(true);
    try {
      const results = await apiTestService.runFullTest();
      setTestResults(results);
    } catch (error) {
      console.error('Erreur lors du diagnostic:', error);
    } finally {
      setIsTesting(false);
    }
  };

  const getStatusIcon = (success: boolean) => {
    return success ? (
      <CheckCircle className="w-4 h-4 text-green-500" />
    ) : (
      <AlertCircle className="w-4 h-4 text-red-500" />
    );
  };

  const getStatusBadge = (success: boolean) => {
    return success ? (
      <Badge variant="default" className="bg-green-100 text-green-800">
        OK
      </Badge>
    ) : (
      <Badge variant="destructive">ÉCHEC</Badge>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wifi className="w-5 h-5" />
          Diagnostic API
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              Testez la connectivité avec le serveur backend et vérifiez les endpoints
            </p>
          </div>
          <Button 
            onClick={runDiagnostic} 
            disabled={isTesting}
            variant="outline"
          >
            {isTesting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Test en cours...
              </>
            ) : (
              <>
                <Wifi className="w-4 h-4 mr-2" />
                Lancer le diagnostic
              </>
            )}
          </Button>
        </div>

        {testResults && (
          <div className="space-y-4">
            {/* Résumé */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">Résumé du diagnostic</h4>
              <pre className="text-sm whitespace-pre-wrap">{testResults.summary}</pre>
            </div>

            {/* Connectivité */}
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                {getStatusIcon(testResults.connectivity.success)}
                Connectivité générale
              </h4>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-sm">{testResults.connectivity.message}</span>
                {getStatusBadge(testResults.connectivity.success)}
              </div>
            </div>

            {/* Authentification */}
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                {getStatusIcon(testResults.auth.success)}
                Authentification
              </h4>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-sm">{testResults.auth.message}</span>
                {getStatusBadge(testResults.auth.success)}
              </div>
            </div>

            {/* Endpoints */}
            <div className="space-y-2">
              <h4 className="font-medium">Endpoints testés</h4>
              <div className="space-y-2">
                {testResults.endpoints.map((endpoint, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(endpoint.success)}
                      <span className="text-sm font-mono">{endpoint.endpoint}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        {endpoint.status ? `Status: ${endpoint.status}` : endpoint.message}
                      </span>
                      {getStatusBadge(endpoint.success)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommandations */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Recommandations</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                {!testResults.connectivity.success && (
                  <li>• Vérifiez que le serveur backend est démarré sur le port 8000</li>
                )}
                {!testResults.auth.success && (
                  <li>• Vérifiez votre authentification et reconnectez-vous si nécessaire</li>
                )}
                {testResults.endpoints.some(e => !e.success) && (
                  <li>• Certains endpoints ne sont pas accessibles, vérifiez la configuration du backend</li>
                )}
                {testResults.connectivity.success && testResults.auth.success && 
                 testResults.endpoints.every(e => e.success) && (
                  <li>• Tous les tests sont passés avec succès !</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ApiDiagnostic;
