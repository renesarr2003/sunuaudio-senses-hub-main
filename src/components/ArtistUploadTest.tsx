import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { audioService } from '../services/audioService';
import { videoService } from '../services/videoService';
import { useAuth } from '../contexts/AuthContext';

const ArtistUploadTest: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [title, setTitle] = useState('Test Upload');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; data?: any } | null>(null);

  const handleAudioFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('📁 Fichier audio sélectionné:', file);
      setAudioFile(file);
    }
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('📁 Fichier vidéo sélectionné:', file);
      setVideoFile(file);
    }
  };

  const testAudioUpload = async () => {
    if (!audioFile) {
      alert('Veuillez sélectionner un fichier audio');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      console.log('🎵 Test upload audio...');
      console.log('👤 Utilisateur:', user);
      console.log('🔐 Authentifié:', isAuthenticated);
      
      const uploadData = {
        title,
        description: 'Test upload audio',
        genre: 'test',
        tags: ['test'],
        is_premium: false,
        price: 0,
        license: 'standard',
        audio_file: audioFile
      };

      console.log('📤 Données d\'upload:', uploadData);
      
      const response = await audioService.uploadAudio(uploadData);
      
      setResult({
        success: true,
        message: 'Upload audio réussi!',
        data: response
      });
      
      console.log('✅ Upload audio réussi:', response);
    } catch (error: any) {
      console.error('❌ Erreur upload audio:', error);
      
      setResult({
        success: false,
        message: `Erreur: ${error.message}`,
        data: error.response?.data || error
      });
    } finally {
      setLoading(false);
    }
  };

  const testVideoUpload = async () => {
    if (!videoFile) {
      alert('Veuillez sélectionner un fichier vidéo');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      console.log('🎬 Test upload vidéo...');
      
      const uploadData = {
        title,
        description: 'Test upload vidéo',
        genre: 'test',
        tags: ['test'],
        is_premium: false,
        price: 0,
        license: 'standard',
        video_file: videoFile
      };

      console.log('📤 Données d\'upload:', uploadData);
      
      const response = await videoService.uploadVideo(uploadData);
      
      setResult({
        success: true,
        message: 'Upload vidéo réussi!',
        data: response
      });
      
      console.log('✅ Upload vidéo réussi:', response);
    } catch (error: any) {
      console.error('❌ Erreur upload vidéo:', error);
      
      setResult({
        success: false,
        message: `Erreur: ${error.message}`,
        data: error.response?.data || error
      });
    } finally {
      setLoading(false);
    }
  };

  const testConnectivity = async () => {
    setLoading(true);
    setResult(null);

    try {
      console.log('🔍 Test de connectivité...');
      
      const audioTest = await audioService.testConnectivity();
      const videoTest = await videoService.testConnectivity();
      
      setResult({
        success: audioTest.success && videoTest.success,
        message: `Audio: ${audioTest.message} | Vidéo: ${videoTest.message}`,
        data: { audio: audioTest, video: videoTest }
      });
      
      console.log('✅ Tests de connectivité:', { audioTest, videoTest });
    } catch (error: any) {
      console.error('❌ Erreur connectivité:', error);
      
      setResult({
        success: false,
        message: `Erreur connectivité: ${error.message}`,
        data: error
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test Upload Artiste - Diagnostic</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">État de l'authentification:</h3>
            <div className="space-y-1 text-sm">
              <div>Authentifié: <Badge variant={isAuthenticated ? "default" : "destructive"}>{isAuthenticated ? "Oui" : "Non"}</Badge></div>
              <div>Utilisateur: {user?.email || "Aucun"}</div>
              <div>Rôle: {user?.role || "Aucun"}</div>
            </div>
          </div>

          <div>
            <Label htmlFor="title">Titre de test</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de test"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="audio-file">Fichier Audio</Label>
              <Input
                id="audio-file"
                type="file"
                accept="audio/*"
                onChange={handleAudioFileChange}
              />
              {audioFile && (
                <p className="text-sm text-muted-foreground mt-1">
                  Audio: {audioFile.name} ({audioFile.size} bytes)
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="video-file">Fichier Vidéo</Label>
              <Input
                id="video-file"
                type="file"
                accept="video/*"
                onChange={handleVideoFileChange}
              />
              {videoFile && (
                <p className="text-sm text-muted-foreground mt-1">
                  Vidéo: {videoFile.name} ({videoFile.size} bytes)
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button 
              onClick={testConnectivity} 
              disabled={loading}
              variant="outline"
            >
              Test Connectivité
            </Button>
            
            <Button 
              onClick={testAudioUpload} 
              disabled={loading || !audioFile}
            >
              Test Upload Audio
            </Button>
            
            <Button 
              onClick={testVideoUpload} 
              disabled={loading || !videoFile}
            >
              Test Upload Vidéo
            </Button>
          </div>

          {result && (
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={result.success ? "default" : "destructive"}>
                  {result.success ? "✅ Succès" : "❌ Échec"}
                </Badge>
                <span>{result.message}</span>
              </div>
              {result.data && (
                <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto max-h-40">
                  {JSON.stringify(result.data, null, 2)}
                </pre>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ArtistUploadTest;
