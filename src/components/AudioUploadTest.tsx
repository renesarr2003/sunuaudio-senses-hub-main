import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { audioService } from '../services/audioService';

const AudioUploadTest: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('Test Audio');
  const [description, setDescription] = useState('Description de test');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string; data?: any } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      console.log('📁 Fichier sélectionné:', selectedFile);
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Veuillez sélectionner un fichier');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      console.log('🚀 Début du test d\'upload...');
      
      const uploadData = {
        title,
        description,
        genre: 'test',
        tags: ['test'],
        is_premium: false,
        price: 0,
        license: 'standard',
        audio_file: file
      };

      console.log('📤 Données d\'upload:', uploadData);
      
      const response = await audioService.uploadAudio(uploadData);
      
      setResult({
        success: true,
        message: 'Upload réussi!',
        data: response
      });
      
      console.log('✅ Upload réussi:', response);
    } catch (error: any) {
      console.error('❌ Erreur d\'upload:', error);
      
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
          <CardTitle>Test d'Upload Audio</CardTitle>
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
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="file">Fichier Audio</Label>
            <Input
              id="file"
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
            />
            {file && (
              <p className="text-sm text-muted-foreground mt-1">
                Fichier sélectionné: {file.name} ({file.size} bytes)
              </p>
            )}
          </div>
          
          <Button 
            onClick={handleUpload} 
            disabled={loading || !file}
            className="w-full"
          >
            {loading ? 'Upload en cours...' : 'Tester l\'Upload'}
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

export default AudioUploadTest;

