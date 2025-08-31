import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { videoService } from '../services/videoService';

const VideoUploadTest: React.FC = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [title, setTitle] = useState('Test Video');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; data?: any } | null>(null);

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setVideoFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!videoFile) {
      alert('Veuillez sélectionner un fichier vidéo');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const uploadData = {
        title,
        description: 'Description de test',
        genre: 'test',
        tags: ['test'],
        is_premium: false,
        price: 0,
        license: 'standard',
        video_file: videoFile
      };

      const response = await videoService.uploadVideo(uploadData);
      
      setResult({
        success: true,
        message: 'Upload vidéo réussi!',
        data: response
      });
    } catch (error: any) {
      setResult({
        success: false,
        message: `Erreur: ${error.message}`,
        data: error.response?.data || error
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Test d'Upload Vidéo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="video">Fichier Vidéo *</Label>
            <Input
              id="video"
              type="file"
              accept="video/*"
              onChange={handleVideoChange}
            />
            {videoFile && (
              <p className="text-sm text-muted-foreground mt-1">
                Vidéo: {videoFile.name} ({videoFile.size} bytes)
              </p>
            )}
          </div>
          
          <Button 
            onClick={handleUpload} 
            disabled={loading || !videoFile}
            className="w-full"
          >
            {loading ? 'Upload en cours...' : 'Tester l\'Upload Vidéo'}
          </Button>
          
          {result && (
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={result.success ? "default" : "destructive"}>
                  {result.success ? "✅ Succès" : "❌ Échec"}
                </Badge>
                <span>{result.message}</span>
              </div>
              {result.data && (
                <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto">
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

export default VideoUploadTest;
