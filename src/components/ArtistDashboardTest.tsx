import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { audioService } from '../services/audioService';
import { analyticsService } from '../services/analyticsService';

const ArtistDashboardTest: React.FC = () => {
  const [audioTest, setAudioTest] = useState<{ success: boolean; message: string; data?: any } | null>(null);
  const [analyticsTest, setAnalyticsTest] = useState<{ success: boolean; message: string; data?: any } | null>(null);
  const [loading, setLoading] = useState(false);

  const testAudioConnectivity = async () => {
    setLoading(true);
    try {
      const result = await audioService.testConnectivity();
      setAudioTest(result);
    } catch (error) {
      setAudioTest({
        success: false,
        message: 'Erreur lors du test audio'
      });
    } finally {
      setLoading(false);
    }
  };

  const testAnalyticsConnectivity = async () => {
    setLoading(true);
    try {
      const result = await analyticsService.testConnectivity();
      setAnalyticsTest(result);
    } catch (error) {
      setAnalyticsTest({
        success: false,
        message: 'Erreur lors du test analytics'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test de Connectivité - Tableau de Bord Artiste</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button 
              onClick={testAudioConnectivity} 
              disabled={loading}
              variant="outline"
            >
              Test Audio Service
            </Button>
            <Button 
              onClick={testAnalyticsConnectivity} 
              disabled={loading}
              variant="outline"
            >
              Test Analytics Service
            </Button>
          </div>

          {audioTest && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Résultat Test Audio:</h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={audioTest.success ? "default" : "destructive"}>
                  {audioTest.success ? "✅ Succès" : "❌ Échec"}
                </Badge>
                <span>{audioTest.message}</span>
              </div>
              {audioTest.data && (
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {JSON.stringify(audioTest.data, null, 2)}
                </pre>
              )}
            </div>
          )}

          {analyticsTest && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Résultat Test Analytics:</h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={analyticsTest.success ? "default" : "destructive"}>
                  {analyticsTest.success ? "✅ Succès" : "❌ Échec"}
                </Badge>
                <span>{analyticsTest.message}</span>
              </div>
              {analyticsTest.data && (
                <pre className="text-xs bg-gray-100 p-2 rounded">
                  {JSON.stringify(analyticsTest.data, null, 2)}
                </pre>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ArtistDashboardTest;
