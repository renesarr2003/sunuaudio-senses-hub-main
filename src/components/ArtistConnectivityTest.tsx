import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, Users, Music } from 'lucide-react';
import { artistService } from '../services/artistService';

const ArtistConnectivityTest: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    data?: any;
  } | null>(null);

  const testConnectivity = async () => {
    setIsLoading(true);
    setResult(null);

    try {
      const testResult = await artistService.testConnectivity();
      setResult(testResult);
    } catch (error) {
      setResult({
        success: false,
        message: `Erreur inattendue: ${error}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  const testArtistRegistration = async () => {
    setIsLoading(true);
    setResult(null);

    try {
      const testData = {
        user: {
          email: 'test.artist@example.com',
          username: 'test_artist',
          password: 'testpass123',
          phone: '+221701234567'
        },
        artist: {
          biography: 'Artiste de test pour vérifier la connectivité',
          social_media: {
            instagram: '@test_artist',
            facebook: 'test.artist'
          }
        }
      };

      const response = await artistService.registerArtist(testData);
      setResult({
        success: true,
        message: 'Inscription d\'artiste réussie',
        data: response
      });
    } catch (error: any) {
      setResult({
        success: false,
        message: `Erreur d'inscription: ${error.response?.data?.error || error.message}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass-effect border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5 text-sunu-green" />
          Test de Connectivité - Artistes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            onClick={testConnectivity}
            disabled={isLoading}
            className="bg-sunu-green hover:bg-sunu-green/80 text-white"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <CheckCircle className="w-4 h-4 mr-2" />
            )}
            Tester Connectivité
          </Button>

          <Button
            onClick={testArtistRegistration}
            disabled={isLoading}
            variant="outline"
            className="border-sunu-yellow text-sunu-yellow hover:bg-sunu-yellow/10"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Music className="w-4 h-4 mr-2" />
            )}
            Test Inscription
          </Button>
        </div>

        {result && (
          <Alert className={result.success ? 'border-green-500' : 'border-red-500'}>
            <div className="flex items-center gap-2">
              {result.success ? (
                <CheckCircle className="w-4 h-4 text-green-500" />
              ) : (
                <XCircle className="w-4 h-4 text-red-500" />
              )}
              <AlertDescription className={result.success ? 'text-green-500' : 'text-red-500'}>
                {result.message}
              </AlertDescription>
            </div>
            
            {result.data && (
              <div className="mt-2 p-2 bg-gray-800 rounded text-sm">
                <pre className="text-xs overflow-auto">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              </div>
            )}
          </Alert>
        )}

        <div className="text-sm text-gray-400">
          <p>• Test de connectivité: Vérifie l'accès à l'API des artistes</p>
          <p>• Test d'inscription: Tente de créer un artiste de test</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ArtistConnectivityTest;


