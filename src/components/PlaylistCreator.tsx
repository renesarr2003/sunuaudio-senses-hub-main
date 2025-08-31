
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { X, Plus, Music, Image } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PlaylistCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'fr' | 'wo';
  onCreatePlaylist: (playlist: any) => void;
}

const PlaylistCreator: React.FC<PlaylistCreatorProps> = ({
  isOpen,
  onClose,
  language,
  onCreatePlaylist
}) => {
  const [playlistName, setPlaylistName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();

  const translations = {
    fr: {
      createPlaylist: 'Créer une playlist',
      playlistName: 'Nom de la playlist',
      description: 'Description',
      coverImage: 'Image de couverture',
      tags: 'Tags',
      addTag: 'Ajouter un tag',
      isPublic: 'Playlist publique',
      cancel: 'Annuler',
      create: 'Créer',
      placeholderName: 'Ma nouvelle playlist',
      placeholderDesc: 'Décrivez votre playlist...',
      placeholderImage: 'URL de l\'image de couverture',
      placeholderTag: 'Entrez un tag',
      success: 'Playlist créée avec succès !',
      error: 'Erreur lors de la création de la playlist',
      creating: 'Création en cours...'
    },
    wo: {
      createPlaylist: 'Sos playlist bu bees',
      playlistName: 'Tur playlist bi',
      description: 'Melante',
      coverImage: 'Nataal bu njëkk',
      tags: 'Tag',
      addTag: 'Yokk tag',
      isPublic: 'Playlist bu nekk ci biir',
      cancel: 'Neenal',
      create: 'Sos',
      placeholderName: 'Sama playlist bu bees',
      placeholderDesc: 'Joxe sa playlist...',
      placeholderImage: 'URL nataal bi',
      placeholderTag: 'Dugal tag',
      success: 'Playlist sos na ak succès !',
      error: 'Erreur ci sos playlist bi',
      creating: 'Sos ci...'
    }
  };

  const t = translations[language];

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleCreate = async () => {
    if (!playlistName.trim()) {
      toast({
        title: "Erreur",
        description: "Le nom de la playlist est requis",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);
    
    try {
      // Simulation d'un délai pour l'API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newPlaylist = {
        id: Date.now(),
        name: playlistName,
        description,
        cover: coverImage || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
        tracks: 0,
        duration: '0min',
        isPublic,
        tags,
        createdAt: new Date().toISOString()
      };

      onCreatePlaylist(newPlaylist);
      
      toast({
        title: "Succès",
        description: t.success,
        variant: "default",
      });

      // Reset form
      setPlaylistName('');
      setDescription('');
      setCoverImage('');
      setTags([]);
      setIsPublic(true);
      onClose();
    } catch (error) {
      toast({
        title: "Erreur",
        description: t.error,
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleClose = () => {
    if (!isCreating) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Music className="w-5 h-5" />
            {t.createPlaylist}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t.playlistName}</Label>
            <Input
              id="name"
              value={playlistName}
              onChange={(e) => setPlaylistName(e.target.value)}
              placeholder={t.placeholderName}
              disabled={isCreating}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">{t.description}</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.placeholderDesc}
              rows={3}
              disabled={isCreating}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cover">{t.coverImage}</Label>
            <div className="flex space-x-2">
              <Input
                id="cover"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder={t.placeholderImage}
                className="flex-1"
                disabled={isCreating}
              />
              <Button variant="outline" size="icon" disabled={isCreating}>
                <Image className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t.tags}</Label>
            <div className="flex space-x-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder={t.placeholderTag}
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                disabled={isCreating}
              />
              <Button onClick={handleAddTag} variant="outline" size="icon" disabled={isCreating}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => handleRemoveTag(tag)}
                    disabled={isCreating}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="public"
              checked={isPublic}
              onCheckedChange={setIsPublic}
              disabled={isCreating}
            />
            <Label htmlFor="public">{t.isPublic}</Label>
          </div>

          <div className="flex space-x-2 pt-4">
            <Button variant="outline" onClick={handleClose} className="flex-1" disabled={isCreating}>
              {t.cancel}
            </Button>
            <Button 
              onClick={handleCreate} 
              className="flex-1 bg-sunu-green hover:bg-sunu-green/80"
              disabled={!playlistName.trim() || isCreating}
            >
              {isCreating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {t.creating}
                </>
              ) : (
                <>
                  <Music className="w-4 h-4 mr-2" />
                  {t.create}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlaylistCreator;
