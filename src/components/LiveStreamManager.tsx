import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { 
  Play, 
  Square, 
  Users, 
  Calendar, 
  Edit, 
  Trash2, 
  Plus,
  Eye,
  MessageCircle,
  Crown,
  Clock,
  Mic,
  Video,
  Settings
} from 'lucide-react';
import { liveService, LiveStream, LiveStreamCreateData } from '../services/liveService';
import LiveVideoStream from './LiveVideoStream';
import LiveVideoViewer from './LiveVideoViewer';

interface LiveStreamManagerProps {
  onLiveStarted?: (live: LiveStream) => void;
  onLiveStopped?: (live: LiveStream) => void;
}

const LiveStreamManager: React.FC<LiveStreamManagerProps> = ({ 
  onLiveStarted, 
  onLiveStopped 
}) => {
  const [myLives, setMyLives] = useState<LiveStream[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [currentStreamingLive, setCurrentStreamingLive] = useState<LiveStream | null>(null);
  const [showViewer, setShowViewer] = useState(false);
  const [viewingLive, setViewingLive] = useState<LiveStream | null>(null);
  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    is_premium: false,
    price: 0,
    max_viewers: 1000,
    scheduled_date: '',
    chat_enabled: true
  });

  useEffect(() => {
    loadMyLives();
  }, []);

  const loadMyLives = async () => {
    setLoading(true);
    try {
      const lives = await liveService.getMyLives();
      setMyLives(lives);
    } catch (error) {
      console.error('Erreur lors du chargement des lives:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.title.trim()) {
      alert('Veuillez saisir un titre pour votre live');
      return;
    }

    setLoading(true);
    try {
      const newLive = await liveService.createLive(createForm);
      setMyLives(prev => [newLive, ...prev]);
      setShowCreateForm(false);
      setCreateForm({
        title: '',
        description: '',
        is_premium: false,
        price: 0,
        max_viewers: 1000,
        scheduled_date: '',
        chat_enabled: true
      });
      alert(`✅ Live "${newLive.title}" créé avec succès !`);
    } catch (error) {
      console.error('Erreur lors de la création du live:', error);
      alert('❌ Erreur lors de la création du live');
    } finally {
      setLoading(false);
    }
  };

  const handleStartLive = async (live: LiveStream) => {
    if (!confirm(`Voulez-vous démarrer le live "${live.title}" ?`)) {
      return;
    }

    setLoading(true);
    try {
      const updatedLive = await liveService.startLive(live.id);
      setMyLives(prev => prev.map(l => l.id === live.id ? updatedLive : l));
      setCurrentStreamingLive(updatedLive);
      onLiveStarted?.(updatedLive);
      alert(`🎬 Live "${live.title}" démarré avec succès !`);
    } catch (error) {
      console.error('Erreur lors du démarrage du live:', error);
      alert('❌ Erreur lors du démarrage du live');
    } finally {
      setLoading(false);
    }
  };

  const handleStopLive = async (live: LiveStream) => {
    if (!confirm(`Voulez-vous arrêter le live "${live.title}" ?`)) {
      return;
    }

    setLoading(true);
    try {
      const updatedLive = await liveService.stopLive(live.id);
      setMyLives(prev => prev.map(l => l.id === live.id ? updatedLive : l));
      setCurrentStreamingLive(null);
      onLiveStopped?.(updatedLive);
      alert(`⏹️ Live "${live.title}" arrêté avec succès !`);
    } catch (error) {
      console.error('Erreur lors de l\'arrêt du live:', error);
      alert('❌ Erreur lors de l\'arrêt du live');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLive = async (live: LiveStream) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer le live "${live.title}" ?`)) {
      return;
    }

    setLoading(true);
    try {
      await liveService.deleteLive(live.id);
      setMyLives(prev => prev.filter(l => l.id !== live.id));
      alert(`🗑️ Live "${live.title}" supprimé avec succès !`);
    } catch (error) {
      console.error('Erreur lors de la suppression du live:', error);
      alert('❌ Erreur lors de la suppression du live');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (startedAt: string, endedAt?: string) => {
    const start = new Date(startedAt);
    const end = endedAt ? new Date(endedAt) : new Date();
    const duration = Math.floor((end.getTime() - start.getTime()) / 1000 / 60);
    return `${duration} min`;
  };

  // Gérer le démarrage du stream vidéo
  const handleStartVideoStream = (live: LiveStream) => {
    setCurrentStreamingLive(live);
  };

  // Gérer l'arrêt du stream vidéo
  const handleStopVideoStream = () => {
    setCurrentStreamingLive(null);
  };

  // Ouvrir le viewer pour regarder un live
  const handleWatchLive = (live: LiveStream) => {
    setViewingLive(live);
    setShowViewer(true);
  };

  // Fermer le viewer
  const handleCloseViewer = () => {
    setShowViewer(false);
    setViewingLive(null);
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec bouton de création */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Mes Lives</h2>
          <p className="text-muted-foreground">
            Gérez vos lives et concerts en direct
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="flex items-center gap-2"
          disabled={loading}
        >
          <Plus className="w-4 h-4" />
          Créer un Live
        </Button>
      </div>

      {/* Formulaire de création */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Créer un nouveau Live</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateLive} className="space-y-4">
              <div>
                <Label htmlFor="title">Titre du Live *</Label>
                <Input
                  id="title"
                  value={createForm.title}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Ex: Concert Live - Teranga"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={createForm.description}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Description de votre live..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="scheduled_date">Date et Heure</Label>
                  <Input
                    id="scheduled_date"
                    type="datetime-local"
                    value={createForm.scheduled_date}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, scheduled_date: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="max_viewers">Nombre max de spectateurs</Label>
                  <Input
                    id="max_viewers"
                    type="number"
                    value={createForm.max_viewers}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, max_viewers: parseInt(e.target.value) || 1000 }))}
                    min="1"
                    max="10000"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_premium"
                    checked={createForm.is_premium}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, is_premium: e.target.checked }))}
                  />
                  <Label htmlFor="is_premium">Live Premium (Payant)</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="chat_enabled"
                    checked={createForm.chat_enabled}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, chat_enabled: e.target.checked }))}
                  />
                  <Label htmlFor="chat_enabled">Chat activé</Label>
                </div>
              </div>

              {createForm.is_premium && (
                <div>
                  <Label htmlFor="price">Prix (FCFA)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={createForm.price}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                    min="0"
                    step="100"
                  />
                </div>
              )}

              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Création...' : 'Créer le Live'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowCreateForm(false)}
                  disabled={loading}
                >
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Liste des lives */}
      <div className="space-y-4">
        {loading && myLives.length === 0 ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Chargement de vos lives...</p>
          </div>
        ) : myLives.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Video className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun live créé</h3>
              <p className="text-muted-foreground mb-4">
                Créez votre premier live pour commencer à diffuser
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Créer mon premier Live
              </Button>
            </CardContent>
          </Card>
        ) : (
          myLives.map((live) => (
            <Card key={live.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{live.title}</h3>
                      <div className="flex gap-1">
                        {live.is_live && (
                          <Badge variant="destructive" className="animate-pulse">
                            <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                            EN DIRECT
                          </Badge>
                        )}
                        {live.is_premium && (
                          <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                            <Crown className="w-3 h-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                        {live.chat_enabled && (
                          <Badge variant="outline">
                            <MessageCircle className="w-3 h-3 mr-1" />
                            Chat
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-3">{live.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{live.viewer_count} spectateurs</span>
                      </div>
                      {live.scheduled_date && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(live.scheduled_date)}</span>
                        </div>
                      )}
                      {live.is_live && live.started_at && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatDuration(live.started_at, live.ended_at)}</span>
                        </div>
                      )}
                      {live.is_premium && (
                        <div className="flex items-center gap-1">
                          <span className="font-semibold text-green-600">{live.price} FCFA</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    {live.is_live ? (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleStopLive(live)}
                        disabled={loading}
                        className="flex items-center gap-1"
                      >
                        <Square className="w-4 h-4" />
                        Arrêter
                      </Button>
                    ) : (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleStartLive(live)}
                        disabled={loading}
                        className="flex items-center gap-1"
                      >
                        <Play className="w-4 h-4" />
                        Démarrer
                      </Button>
                    )}
                    
                                         <Button
                       variant="outline"
                       size="sm"
                       disabled={loading}
                       className="flex items-center gap-1"
                     >
                       <Edit className="w-4 h-4" />
                     </Button>
                     
                     {live.is_live && (
                       <Button
                         variant="outline"
                         size="sm"
                         onClick={() => handleWatchLive(live)}
                         className="flex items-center gap-1"
                       >
                         <Eye className="w-4 h-4" />
                         Regarder
                       </Button>
                     )}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteLive(live)}
                      disabled={loading}
                      className="flex items-center gap-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {live.is_live && (
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-green-600">
                          <Mic className="w-4 h-4" />
                          <span className="text-sm font-medium">Diffusion en cours</span>
                        </div>
                        <div className="flex items-center gap-1 text-blue-600">
                          <Eye className="w-4 h-4" />
                          <span className="text-sm">{live.viewer_count} en train de regarder</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4 mr-1" />
                        Paramètres
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))
                 )}
       </div>

       {/* Stream vidéo en direct */}
       {currentStreamingLive && (
         <div className="mt-8">
           <LiveVideoStream
             liveId={currentStreamingLive.id}
             title={currentStreamingLive.title}
             isStreaming={currentStreamingLive.is_live}
             onStartStream={() => handleStartVideoStream(currentStreamingLive)}
             onStopStream={handleStopVideoStream}
             viewerCount={currentStreamingLive.viewer_count}
             isPremium={currentStreamingLive.is_premium}
             price={currentStreamingLive.price}
           />
         </div>
       )}

       {/* Viewer pour regarder un live */}
       {showViewer && viewingLive && (
         <LiveVideoViewer
           liveId={viewingLive.id}
           title={viewingLive.title}
           artistName={viewingLive.artist.username}
           isPremium={viewingLive.is_premium}
           price={viewingLive.price}
           streamUrl={viewingLive.stream_url}
           onClose={handleCloseViewer}
         />
       )}
     </div>
   );
 };

export default LiveStreamManager;
