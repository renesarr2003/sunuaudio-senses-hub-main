import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { 
  Upload, 
  Music, 
  BarChart3, 
  DollarSign, 
  Settings, 
  Plus,
  Play,
  Pause,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  User,
  Share2,
  MessageCircle,
  Bell,
  CreditCard,
  Users,
  Video,
  Mic,
  Calendar,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Heart,
  Download,
  Star,
  Crown,
  Lock,
  Unlock,
  Clock,
  Search,
  Filter
} from 'lucide-react';
import { audioService, AudioTrack, AudioUploadData } from '../services/audioService';
import { videoService, VideoTrack, VideoUploadData } from '../services/videoService';
import { analyticsService, AnalyticsData, RevenueData } from '../services/analyticsService';
import { apiTestService } from '../services/apiTest';
import ApiDiagnostic from '../components/ApiDiagnostic';
import AudioPlayer from '../components/AudioPlayer';
import VideoPlayer from '../components/VideoPlayer';
import LiveStreamManager from '../components/LiveStreamManager';


const ArtistDashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upload');
  const [myAudios, setMyAudios] = useState<AudioTrack[]>([]);
  const [myVideos, setMyVideos] = useState<VideoTrack[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [revenue, setRevenue] = useState<RevenueData | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    genre: '',
    tags: '',
    is_premium: false,
    price: 0,
    license: 'standard',
    audio_file: null as File | null,
    artist_image: null as File | null
  });
  const [videoUploadForm, setVideoUploadForm] = useState({
    title: '',
    description: '',
    genre: '',
    tags: '',
    is_premium: false,
    price: 0,
    license: 'standard',
    video_file: null as File | null
  });

  // États pour les nouvelles fonctionnalités
  const [profileForm, setProfileForm] = useState({
    full_name: user?.full_name || '',
    bio: '',
    location: '',
    website: '',
    social_links: {
      facebook: '',
      twitter: '',
      instagram: '',
      youtube: ''
    },
    avatar: null as File | null
  });

  // États pour le diagnostic API
  const [isTestingApi, setIsTestingApi] = useState(false);
  const [apiTestReport, setApiTestReport] = useState<any>(null);

  const [monetizationForm, setMonetizationForm] = useState({
    pricing_model: 'free', // free, pay_per_view, subscription, donation
    price: 0,
    subscription_price: 0,
    subscription_duration: 'monthly', // monthly, yearly
    allow_downloads: false,
    download_price: 0
  });

  const [subscribers, setSubscribers] = useState([]);
  const [comments, setComments] = useState([]);
  const [payments, setPayments] = useState([]);
  
  // États pour la lecture audio
  const [currentPlayingAudio, setCurrentPlayingAudio] = useState<AudioTrack | null>(null);
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  
  // États pour la lecture vidéo
  const [currentPlayingVideo, setCurrentPlayingVideo] = useState<VideoTrack | null>(null);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'artist') {
      navigate('/auth');
      return;
    }
    loadDashboardData();
  }, [isAuthenticated, user, navigate]);

  const loadDashboardData = async () => {
    setLoading(true);
    console.log('🔄 Début du chargement des données du tableau de bord...');
    
    // Charger les données individuellement pour une meilleure gestion d'erreur
    try {
      const audiosData = await audioService.getMyAudios();
      console.log('✅ Audios chargés:', audiosData);
      setMyAudios(audiosData);
    } catch (error) {
      console.warn('⚠️ Erreur lors du chargement des audios:', error.message);
      setMyAudios([]);
    }

    try {
      const videosData = await videoService.getMyVideos();
      console.log('✅ Vidéos chargées:', videosData);
      setMyVideos(videosData);
    } catch (error) {
      console.warn('⚠️ Erreur lors du chargement des vidéos:', error.message);
      setMyVideos([]);
    }

    try {
      const analyticsData = await analyticsService.getArtistAnalytics();
      console.log('✅ Analytics chargés:', analyticsData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.warn('⚠️ Erreur lors du chargement des analytics:', error.message);
      setAnalytics({
        period: {
          start_date: new Date().toISOString(),
          end_date: new Date().toISOString(),
          days: 30
        },
        overview: {
          total_plays: 0,
          total_revenue: 0,
          total_audios: 0,
          avg_plays_per_audio: 0
        },
        top_audios: [],
        daily_stats: []
      });
    }

    try {
      const revenueData = await analyticsService.getArtistRevenue();
      console.log('✅ Revenus chargés:', revenueData);
      setRevenue(revenueData);
    } catch (error) {
      console.warn('⚠️ Erreur lors du chargement des revenus:', error.message);
      setRevenue({
        total_revenue: 0,
        total_sales: 0,
        monthly_revenue: [],
        recent_payments: []
      });
    }

    console.log('✅ Chargement des données terminé');
    setLoading(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, audio_file: file }));
    }
  };

  const handleArtistImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, artist_image: file }));
    }
  };

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoUploadForm(prev => ({ ...prev, video_file: file }));
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.audio_file) {
      alert('Veuillez sélectionner un fichier audio');
      return;
    }

    setLoading(true);
    try {
      const uploadData: AudioUploadData = {
        title: uploadForm.title,
        description: uploadForm.description,
        genre: uploadForm.genre,
        tags: uploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        is_premium: uploadForm.is_premium,
        price: uploadForm.price,
        license: uploadForm.license,
        audio_file: uploadForm.audio_file,
        artist_image: uploadForm.artist_image || undefined
      };

      console.log('🎵 Publication audio en cours...', uploadData.title);
      await audioService.uploadAudio(uploadData);
      
      // Réinitialiser le formulaire
      setUploadForm({
        title: '',
        description: '',
        genre: '',
        tags: '',
        is_premium: false,
        price: 0,
        license: 'standard',
        audio_file: null,
        artist_image: null
      });
      
      // Recharger les données
      await loadDashboardData();
      
      // Basculer vers l'onglet bibliothèque pour voir le contenu publié
      setActiveTab('content');
      
      // Notification de succès
      alert(`✅ Audio "${uploadData.title}" publié avec succès ! Vous pouvez le voir dans votre bibliothèque.`);
      
      console.log('✅ Audio publié avec succès, données rechargées');
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
      alert('❌ Erreur lors de la publication de l\'audio');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAudio = async (audioId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet audio ?')) {
      try {
        await audioService.deleteAudio(audioId);
        loadDashboardData();
        alert('Audio supprimé avec succès');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  // Fonctions pour la lecture audio
  const handlePlayAudio = (audio: AudioTrack) => {
    setCurrentPlayingAudio(audio);
    setShowAudioPlayer(true);
  };

  const handleAudioPlay = () => {
    console.log('🎵 Audio en cours de lecture:', currentPlayingAudio?.title);
  };

  const handleAudioPause = () => {
    console.log('⏸️ Audio en pause:', currentPlayingAudio?.title);
  };

  const handleAudioEnded = () => {
    console.log('✅ Audio terminé:', currentPlayingAudio?.title);
    setCurrentPlayingAudio(null);
    setShowAudioPlayer(false);
  };

  const closeAudioPlayer = () => {
    setShowAudioPlayer(false);
    setCurrentPlayingAudio(null);
  };

  const handleVideoPlay = (video: VideoTrack) => {
    setCurrentPlayingVideo(video);
    setShowVideoPlayer(true);
    console.log('🎬 Vidéo en cours de lecture:', video.title);
  };

  const closeVideoPlayer = () => {
    setShowVideoPlayer(false);
    setCurrentPlayingVideo(null);
  };

  const handleVideoUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUploadForm.video_file) {
      alert('Veuillez sélectionner un fichier vidéo');
      return;
    }

    setLoading(true);
    try {
      const uploadData: VideoUploadData = {
        title: videoUploadForm.title,
        description: videoUploadForm.description,
        genre: videoUploadForm.genre,
        tags: videoUploadForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        is_premium: videoUploadForm.is_premium,
        price: videoUploadForm.price,
        license: videoUploadForm.license,
        video_file: videoUploadForm.video_file
      };

      console.log('🎬 Publication vidéo en cours...', uploadData.title);
      await videoService.uploadVideo(uploadData);
      
      // Réinitialiser le formulaire
      setVideoUploadForm({
        title: '',
        description: '',
        genre: '',
        tags: '',
        is_premium: false,
        price: 0,
        license: 'standard',
        video_file: null
      });
      
      // Recharger les données
      await loadDashboardData();
      
      // Basculer vers l'onglet bibliothèque pour voir le contenu publié
      setActiveTab('content');
      
      // Notification de succès
      alert(`✅ Vidéo "${uploadData.title}" publiée avec succès ! Vous pouvez la voir dans votre bibliothèque.`);
      
      console.log('✅ Vidéo publiée avec succès, données rechargées');
    } catch (error) {
      console.error('Erreur lors de l\'upload:', error);
      alert('❌ Erreur lors de la publication de la vidéo');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVideo = async (videoId: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette vidéo ?')) {
      try {
        await videoService.deleteVideo(videoId);
        loadDashboardData();
        alert('Vidéo supprimée avec succès');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleApiTest = async () => {
    setIsTestingApi(true);
    try {
      const report = await apiTestService.runFullTest();
      setApiTestReport(report);
      console.log('📋 Rapport API généré:', report);
    } catch (error) {
      console.error('Erreur lors du test API:', error);
      setApiTestReport('Erreur lors du test API');
    } finally {
      setIsTestingApi(false);
    }
  };

  if (!isAuthenticated || user?.role !== 'artist') {
    return <div>Accès non autorisé</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Tableau de Bord Artiste</h1>
            <p className="text-muted-foreground">
              Bienvenue, {user?.full_name || user?.email} ! Gérez vos publications, analytics et revenus.
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handleApiTest}
              disabled={isTestingApi}
              className="flex items-center gap-2"
            >
              {isTestingApi ? 'Test en cours...' : '🔧 Test API'}
            </Button>
            <Button 
              variant="outline" 
              onClick={loadDashboardData}
              disabled={loading}
              className="flex items-center gap-2"
            >
              {loading ? 'Chargement...' : '🔄 Recharger'}
            </Button>
          </div>
        </div>
        
        {apiTestReport && (
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Rapport de Test API</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-gray-100 p-4 rounded overflow-auto max-h-96">
                {apiTestReport}
              </pre>
            </CardContent>
          </Card>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-12 gap-1">
          <TabsTrigger value="profile" className="flex items-center gap-1 text-xs">
            <User className="w-3 h-3" />
            Profil
          </TabsTrigger>
          <TabsTrigger value="upload" className="flex items-center gap-1 text-xs">
            <Upload className="w-3 h-3" />
            Audio
          </TabsTrigger>
          <TabsTrigger value="upload-video" className="flex items-center gap-1 text-xs">
            <Video className="w-3 h-3" />
            Vidéo
          </TabsTrigger>
          <TabsTrigger value="live" className="flex items-center gap-1 text-xs">
            <Mic className="w-3 h-3" />
            Live
          </TabsTrigger>
          <TabsTrigger value="content" className="flex items-center gap-1 text-xs">
            <Music className="w-3 h-3" />
            Bibliothèque
          </TabsTrigger>
          <TabsTrigger value="monetization" className="flex items-center gap-1 text-xs">
            <Crown className="w-3 h-3" />
            Monétisation
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-1 text-xs">
            <BarChart3 className="w-3 h-3" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="revenue" className="flex items-center gap-1 text-xs">
            <DollarSign className="w-3 h-3" />
            Revenus
          </TabsTrigger>
          <TabsTrigger value="subscribers" className="flex items-center gap-1 text-xs">
            <Users className="w-3 h-3" />
            Abonnés
          </TabsTrigger>
          <TabsTrigger value="social" className="flex items-center gap-1 text-xs">
            <Share2 className="w-3 h-3" />
            Partage
          </TabsTrigger>
          <TabsTrigger value="interactions" className="flex items-center gap-1 text-xs">
            <MessageCircle className="w-3 h-3" />
            Interactions
          </TabsTrigger>

          <TabsTrigger value="settings" className="flex items-center gap-1 text-xs">
            <Settings className="w-3 h-3" />
            Paramètres
          </TabsTrigger>
        </TabsList>

        {/* Onglet Gestion du Profil */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Gérer Mon Profil d'Artiste
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="full_name">Nom Complet *</Label>
                    <Input
                      id="full_name"
                      value={profileForm.full_name}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, full_name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Localisation</Label>
                    <Input
                      id="location"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Dakar, Sénégal"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="bio">Biographie</Label>
                  <Textarea
                    id="bio"
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                    rows={4}
                    placeholder="Parlez-nous de votre parcours musical..."
                  />
                </div>

                <div>
                  <Label htmlFor="website">Site Web</Label>
                  <Input
                    id="website"
                    value={profileForm.website}
                    onChange={(e) => setProfileForm(prev => ({ ...prev, website: e.target.value }))}
                    placeholder="https://votre-site.com"
                  />
                </div>

                <div>
                  <Label>Réseaux Sociaux</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <Facebook className="w-4 h-4 text-blue-600" />
                      <Input
                        value={profileForm.social_links.facebook}
                        onChange={(e) => setProfileForm(prev => ({
                          ...prev,
                          social_links: { ...prev.social_links, facebook: e.target.value }
                        }))}
                        placeholder="Facebook"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Twitter className="w-4 h-4 text-blue-400" />
                      <Input
                        value={profileForm.social_links.twitter}
                        onChange={(e) => setProfileForm(prev => ({
                          ...prev,
                          social_links: { ...prev.social_links, twitter: e.target.value }
                        }))}
                        placeholder="Twitter"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Instagram className="w-4 h-4 text-pink-600" />
                      <Input
                        value={profileForm.social_links.instagram}
                        onChange={(e) => setProfileForm(prev => ({
                          ...prev,
                          social_links: { ...prev.social_links, instagram: e.target.value }
                        }))}
                        placeholder="Instagram"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Youtube className="w-4 h-4 text-red-600" />
                      <Input
                        value={profileForm.social_links.youtube}
                        onChange={(e) => setProfileForm(prev => ({
                          ...prev,
                          social_links: { ...prev.social_links, youtube: e.target.value }
                        }))}
                        placeholder="YouTube"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="avatar">Photo de Profil</Label>
                  <Input
                    id="avatar"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setProfileForm(prev => ({ ...prev, avatar: file }));
                      }
                    }}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Sauvegarder le Profil
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Onglet Publication Audio */}
        <TabsContent value="upload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Publier un Nouvel Audio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Titre *</Label>
                    <Input
                      id="title"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="genre">Genre</Label>
                    <Input
                      id="genre"
                      value={uploadForm.genre}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, genre: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="tags">Tags (séparés par des virgules)</Label>
                  <Input
                    id="tags"
                    value={uploadForm.tags}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="rap, hip-hop, sénégal"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="license">Licence</Label>
                    <select
                      id="license"
                      value={uploadForm.license}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, license: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="standard">Standard</option>
                      <option value="creative_commons">Creative Commons</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="price">Prix (FCFA)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={uploadForm.price}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      disabled={!uploadForm.is_premium}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      id="is_premium"
                      type="checkbox"
                      checked={uploadForm.is_premium}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, is_premium: e.target.checked }))}
                    />
                    <Label htmlFor="is_premium">Contenu Premium</Label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="audio_file">Fichier Audio *</Label>
                  <Input
                    id="audio_file"
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="artist_image">Image du Chanteur</Label>
                  <Input
                    id="artist_image"
                    type="file"
                    accept="image/*"
                    onChange={handleArtistImageChange}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Ajoutez une photo du chanteur ou de l'artiste pour accompagner l'audio
                  </p>
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Publication...' : 'Publier l\'Audio'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Onglet Publication Vidéo */}
        <TabsContent value="upload-video" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Publier une Nouvelle Vidéo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleVideoUpload} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="video-title">Titre *</Label>
                    <Input
                      id="video-title"
                      value={videoUploadForm.title}
                      onChange={(e) => setVideoUploadForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="video-genre">Genre</Label>
                    <Input
                      id="video-genre"
                      value={videoUploadForm.genre}
                      onChange={(e) => setVideoUploadForm(prev => ({ ...prev, genre: e.target.value }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="video-description">Description</Label>
                  <Textarea
                    id="video-description"
                    value={videoUploadForm.description}
                    onChange={(e) => setVideoUploadForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="video-tags">Tags (séparés par des virgules)</Label>
                  <Input
                    id="video-tags"
                    value={videoUploadForm.tags}
                    onChange={(e) => setVideoUploadForm(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="rap, hip-hop, sénégal"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="video-license">Licence</Label>
                    <select
                      id="video-license"
                      value={videoUploadForm.license}
                      onChange={(e) => setVideoUploadForm(prev => ({ ...prev, license: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="standard">Standard</option>
                      <option value="creative_commons">Creative Commons</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="video-price">Prix (FCFA)</Label>
                    <Input
                      id="video-price"
                      type="number"
                      value={videoUploadForm.price}
                      onChange={(e) => setVideoUploadForm(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      disabled={!videoUploadForm.is_premium}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      id="video-is-premium"
                      type="checkbox"
                      checked={videoUploadForm.is_premium}
                      onChange={(e) => setVideoUploadForm(prev => ({ ...prev, is_premium: e.target.checked }))}
                    />
                    <Label htmlFor="video-is-premium">Contenu Premium</Label>
                  </div>
                </div>

                <div>
                  <Label htmlFor="video-file">Fichier Vidéo *</Label>
                  <Input
                    id="video-file"
                    type="file"
                    accept="video/*"
                    onChange={handleVideoFileChange}
                    required
                  />
                </div>

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? 'Publication...' : 'Publier la Vidéo'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Onglet Live Streaming */}
        <TabsContent value="live" className="space-y-6">
          <LiveStreamManager 
            onLiveStarted={(live) => {
              console.log('🎬 Live démarré:', live.title);
              // Ici vous pouvez ajouter des actions supplémentaires
            }}
            onLiveStopped={(live) => {
              console.log('⏹️ Live arrêté:', live.title);
              // Ici vous pouvez ajouter des actions supplémentaires
            }}
          />
        </TabsContent>



        {/* Onglet Bibliothèque */}
        <TabsContent value="content" className="space-y-6">
          {/* En-tête de la bibliothèque */}
          <Card className="bg-gradient-to-r from-gray-800 to-gray-900 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">📚 Votre Bibliothèque</h2>
                  <p className="text-gray-300">
                    Gérez tous vos contenus publiés : {myAudios.length} audios et {myVideos.length} vidéos
                  </p>
                  {loading && (
                    <p className="text-green-400 text-sm mt-2">
                      🔄 Chargement en cours...
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-green-400">{myAudios.length + myVideos.length}</div>
                  <div className="text-sm text-green-400">Contenus publiés</div>
                  {myAudios.length === 0 && myVideos.length === 0 && !loading && (
                    <div className="text-xs text-orange-400 mt-1">
                      ⚠️ Aucun contenu trouvé
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mes Audios */}
                      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
            <CardHeader className="bg-gradient-to-r from-green-600/20 to-blue-600/20 border-b border-gray-700">
              <CardTitle className="flex items-center gap-2 text-white">
                <Music className="w-5 h-5 text-green-400" />
                Mes Audios ({myAudios.length})
              </CardTitle>
            </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400 mx-auto mb-2"></div>
                    <p className="text-gray-300">Chargement de vos audios...</p>
                  </div>
                ) : myAudios.length === 0 ? (
                  <div className="text-center py-8 text-gray-300">
                    <Music className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                    <p className="text-lg font-medium mb-2 text-white">Aucun audio publié</p>
                    <p className="text-sm">Commencez par publier votre premier audio !</p>
                    <Button 
                      className="mt-4 bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => setActiveTab('upload')}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Publier un Audio
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myAudios.map((audio) => (
                      <div key={audio.id} className="border border-gray-700 rounded-xl p-4 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {/* Image de l'artiste */}
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-600 flex items-center justify-center">
                              {audio.artist_image ? (
                                <img 
                                  src={audio.artist_image} 
                                  alt={`${audio.artist?.username || 'Artiste'}`}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                                  <span className="text-white font-bold text-lg">
                                    {audio.artist?.username?.charAt(0)?.toUpperCase() || 'A'}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg text-white">{audio.title}</h3>
                              <p className="text-sm text-gray-300">{audio.artist?.username || 'Artiste'}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" title="Modifier" className="bg-gray-700 border-gray-600 hover:bg-gray-600 text-white">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => handleDeleteAudio(audio.id)}
                              title="Supprimer"
                              className="bg-red-600 hover:bg-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-300 mb-3">{audio.description}</p>
                        <div className="flex gap-2 mb-3 flex-wrap">
                          <Badge variant={audio.is_premium ? "default" : "secondary"} className={audio.is_premium ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "bg-gray-600 text-white"}>
                            {audio.is_premium ? '💎 Premium' : '🆓 Gratuit'}
                          </Badge>
                          {audio.is_premium && (
                            <Badge variant="outline" className="bg-yellow-600/20 text-yellow-300 border-yellow-500">
                              💰 {audio.price} FCFA
                            </Badge>
                          )}
                          <Badge variant="outline" className="bg-blue-600/20 text-blue-300 border-blue-500">
                            🎵 {audio.genre}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center text-sm border-t border-gray-600 pt-2">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handlePlayAudio(audio)}
                              className="flex items-center gap-1 bg-green-600 hover:bg-green-700 border-green-500 text-white"
                            >
                              <Play className="w-4 h-4" />
                              Écouter
                            </Button>
                            <span className="flex items-center gap-1 text-gray-400">
                              <Play className="w-4 h-4" />
                              {audio.listen_count || 0} écoutes
                            </span>
                          </div>
                          <span className="text-gray-400">
                            📅 {new Date(audio.created_at).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Mes Vidéos */}
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
              <CardHeader className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-gray-700">
                <CardTitle className="flex items-center gap-2 text-white">
                  <Video className="w-5 h-5 text-blue-400" />
                  Mes Vidéos ({myVideos.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2"></div>
                    <p className="text-gray-300">Chargement de vos vidéos...</p>
                  </div>
                ) : myVideos.length === 0 ? (
                  <div className="text-center py-8 text-gray-300">
                    <Video className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                    <p className="text-lg font-medium mb-2 text-white">Aucune vidéo publiée</p>
                    <p className="text-sm">Commencez par publier votre première vidéo !</p>
                    <Button 
                      className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => setActiveTab('upload-video')}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Publier une Vidéo
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myVideos.map((video) => (
                      <div key={video.id} className="border border-gray-700 rounded-xl p-4 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg text-white">{video.title}</h3>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => handleVideoPlay(video)}
                              title="Lire la vidéo"
                              className="bg-blue-600 border-blue-500 hover:bg-blue-700 text-white"
                            >
                              <Play className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" title="Modifier" className="bg-gray-700 border-gray-600 hover:bg-gray-600 text-white">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => handleDeleteVideo(video.id)}
                              title="Supprimer"
                              className="bg-red-600 hover:bg-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-300 mb-3">{video.description}</p>
                        <div className="flex gap-2 mb-3 flex-wrap">
                          <Badge variant={video.is_premium ? "default" : "secondary"} className={video.is_premium ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "bg-gray-600 text-white"}>
                            {video.is_premium ? '💎 Premium' : '🆓 Gratuit'}
                          </Badge>
                          {video.is_premium && (
                            <Badge variant="outline" className="bg-yellow-600/20 text-yellow-300 border-yellow-500">
                              💰 {video.price} FCFA
                            </Badge>
                          )}
                          <Badge variant="outline" className="bg-purple-600/20 text-purple-300 border-purple-500">
                            📹 {video.resolution || 'HD'}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center text-sm border-t border-gray-600 pt-2">
                          <span className="flex items-center gap-1 text-gray-300">
                            <Eye className="w-4 h-4 text-blue-400" />
                            {video.view_count || 0} vues
                          </span>
                          <span className="text-gray-400">
                            📅 {new Date(video.created_at).toLocaleDateString('fr-FR')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Organisation et Playlists */}
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
            <CardHeader className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-b border-gray-700">
              <CardTitle className="flex items-center gap-2 text-white">
                <Plus className="w-5 h-5 text-indigo-400" />
                Organisation et Playlists
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-gray-700 border-gray-600 hover:bg-gray-600 text-white">
                  <Plus className="w-6 h-6 mb-2 text-indigo-400" />
                  <span>Créer une Playlist</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-gray-700 border-gray-600 hover:bg-gray-600 text-white">
                  <Star className="w-6 h-6 mb-2 text-yellow-400" />
                  <span>Contenus Favoris</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-gray-700 border-gray-600 hover:bg-gray-600 text-white">
                  <Download className="w-6 h-6 mb-2 text-blue-400" />
                  <span>Archives</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>



        {/* Onglet Monétisation */}
        <TabsContent value="monetization" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Modèles de Monétisation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5" />
                  Modèles de Monétisation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <Label htmlFor="pricing-model">Modèle de Prix</Label>
                    <select
                      id="pricing-model"
                      value={monetizationForm.pricing_model}
                      onChange={(e) => setMonetizationForm(prev => ({ ...prev, pricing_model: e.target.value }))}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="free">Gratuit</option>
                      <option value="pay_per_view">Pay-per-View</option>
                      <option value="subscription">Abonnement</option>
                      <option value="donation">Dons</option>
                    </select>
                  </div>

                  {monetizationForm.pricing_model === 'pay_per_view' && (
                    <div>
                      <Label htmlFor="price">Prix par Vue (FCFA)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={monetizationForm.price}
                        onChange={(e) => setMonetizationForm(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      />
                    </div>
                  )}

                  {monetizationForm.pricing_model === 'subscription' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="subscription-price">Prix Abonnement (FCFA)</Label>
                        <Input
                          id="subscription-price"
                          type="number"
                          value={monetizationForm.subscription_price}
                          onChange={(e) => setMonetizationForm(prev => ({ ...prev, subscription_price: parseFloat(e.target.value) || 0 }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="subscription-duration">Durée</Label>
                        <select
                          id="subscription-duration"
                          value={monetizationForm.subscription_duration}
                          onChange={(e) => setMonetizationForm(prev => ({ ...prev, subscription_duration: e.target.value }))}
                          className="w-full p-2 border rounded-md"
                        >
                          <option value="monthly">Mensuel</option>
                          <option value="yearly">Annuel</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <input
                      id="allow-downloads"
                      type="checkbox"
                      checked={monetizationForm.allow_downloads}
                      onChange={(e) => setMonetizationForm(prev => ({ ...prev, allow_downloads: e.target.checked }))}
                    />
                    <Label htmlFor="allow-downloads">Autoriser les Téléchargements</Label>
                  </div>

                  {monetizationForm.allow_downloads && (
                    <div>
                      <Label htmlFor="download-price">Prix Téléchargement (FCFA)</Label>
                      <Input
                        id="download-price"
                        type="number"
                        value={monetizationForm.download_price}
                        onChange={(e) => setMonetizationForm(prev => ({ ...prev, download_price: parseFloat(e.target.value) || 0 }))}
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full">
                    Appliquer la Monétisation
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Statistiques de Monétisation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Statistiques de Monétisation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">125,000</div>
                      <div className="text-sm text-green-600">FCFA Revenus</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">1,234</div>
                      <div className="text-sm text-blue-600">Ventes</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Contenus Gratuits:</span>
                      <span className="font-bold">15</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Contenus Payants:</span>
                      <span className="font-bold">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Abonnés Premium:</span>
                      <span className="font-bold">45</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taux de Conversion:</span>
                      <span className="font-bold">12.5%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Onglet Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          {analytics ? (
            <>
              {/* Statistiques Principales */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Écoutes</CardTitle>
                    <Play className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.overview.total_plays}</div>
                    <p className="text-xs text-muted-foreground">+12% ce mois</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Revenus Totaux</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{analytics.overview.total_revenue} FCFA</div>
                    <p className="text-xs text-muted-foreground">+8% ce mois</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Abonnés</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">2,847</div>
                    <p className="text-xs text-muted-foreground">+156 ce mois</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Téléchargements</CardTitle>
                    <Download className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,234</div>
                    <p className="text-xs text-muted-foreground">+45 ce mois</p>
                  </CardContent>
                </Card>
              </div>

              {/* Statistiques Détaillées */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance par Contenu</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {myAudios.slice(0, 5).map((audio, index) => (
                        <div key={audio.id} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-medium">{audio.title}</div>
                            <div className="text-sm text-muted-foreground">{audio.genre}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{audio.listen_count} écoutes</div>
                            <div className="text-xs text-muted-foreground">
                              {audio.is_premium ? `${audio.price} FCFA` : 'Gratuit'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Géographie des Auditeurs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Sénégal</span>
                        <span className="font-bold">45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Côte d'Ivoire</span>
                        <span className="font-bold">23%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Mali</span>
                        <span className="font-bold">18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>France</span>
                        <span className="font-bold">14%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Tendances */}
              <Card>
                <CardHeader>
                  <CardTitle>Tendances et Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">Peak Time</div>
                      <div className="text-sm text-blue-600">20h-22h</div>
                      <div className="text-xs text-muted-foreground">Heure de pointe</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">Retention</div>
                      <div className="text-sm text-green-600">78%</div>
                      <div className="text-xs text-muted-foreground">Taux de rétention</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">Engagement</div>
                      <div className="text-sm text-purple-600">4.2/5</div>
                      <div className="text-xs text-muted-foreground">Note moyenne</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="text-center py-8">Chargement des analytics...</div>
          )}
        </TabsContent>

        {/* Onglet Revenus */}
        <TabsContent value="revenue" className="space-y-6">
          {revenue ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenus Totaux</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{revenue.total_revenue} FCFA</div>
                    <p className="text-muted-foreground">{revenue.total_sales} ventes</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Derniers Paiements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {revenue.recent_payments.slice(0, 3).map((payment) => (
                        <div key={payment.id} className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{payment.audio_title}</p>
                            <p className="text-sm text-muted-foreground">{payment.buyer}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold">{payment.amount} FCFA</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(payment.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">Chargement des revenus...</div>
          )}
        </TabsContent>

        {/* Onglet Abonnés */}
        <TabsContent value="subscribers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Statistiques Abonnés */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Mes Abonnés
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">2,847</div>
                    <div className="text-sm text-blue-600">Total Abonnés</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-xl font-bold">156</div>
                      <div className="text-xs text-muted-foreground">Ce mois</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold">45</div>
                      <div className="text-xs text-muted-foreground">Premium</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Derniers Abonnés */}
            <Card>
              <CardHeader>
                <CardTitle>Derniers Abonnés</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                        <div>
                          <div className="font-medium">Utilisateur {i}</div>
                          <div className="text-xs text-muted-foreground">Il y a {i} heure{i > 1 ? 's' : ''}</div>
                        </div>
                      </div>
                      <Badge variant="outline">Nouveau</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions Abonnés */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button className="w-full" variant="outline">
                    <Bell className="w-4 h-4 mr-2" />
                    Envoyer Notification
                  </Button>
                  <Button className="w-full" variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message de Masse
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Événement Privé
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Crown className="w-4 h-4 mr-2" />
                    Offre Premium
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Onglet Partage Social */}
        <TabsContent value="social" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Partage de Contenu */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Partager du Contenu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Sélectionner un Contenu</Label>
                    <select className="w-full p-2 border rounded-md mt-1">
                      <option>Sélectionner un audio/vidéo...</option>
                      <option>Mon dernier single</option>
                      <option>Concert live</option>
                      <option>Interview exclusive</option>
                    </select>
                  </div>

                  <div>
                    <Label>Message Personnalisé</Label>
                    <Textarea
                      placeholder="Ajoutez votre message pour les réseaux sociaux..."
                      rows={3}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Réseaux Sociaux</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Button variant="outline" className="flex items-center gap-2">
                        <Facebook className="w-4 h-4 text-blue-600" />
                        Facebook
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Twitter className="w-4 h-4 text-blue-400" />
                        Twitter
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Instagram className="w-4 h-4 text-pink-600" />
                        Instagram
                      </Button>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Youtube className="w-4 h-4 text-red-600" />
                        YouTube
                      </Button>
                    </div>
                  </div>

                  <Button className="w-full">
                    Partager Maintenant
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Campagnes de Partage */}
            <Card>
              <CardHeader>
                <CardTitle>Campagnes de Partage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">Nouveau Single</h4>
                      <Badge variant="outline">En cours</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Promotion du nouveau single sur tous les réseaux
                    </p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">Facebook</Badge>
                      <Badge variant="secondary">Instagram</Badge>
                      <Badge variant="secondary">Twitter</Badge>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">Concert Live</h4>
                      <Badge variant="outline">Planifié</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Annonce du concert live du 15 décembre
                    </p>
                    <div className="flex gap-2">
                      <Badge variant="secondary">YouTube</Badge>
                      <Badge variant="secondary">Instagram</Badge>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Nouvelle Campagne
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Onglet Interactions */}
        <TabsContent value="interactions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Commentaires Récents */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Commentaires Récents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b pb-3 last:border-b-0">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">Fan {i}</span>
                            <span className="text-xs text-muted-foreground">Il y a {i} heure{i > 1 ? 's' : ''}</span>
                          </div>
                          <p className="text-sm mb-2">
                            "Super morceau ! J'adore votre style musical. Continuez comme ça !"
                          </p>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">Répondre</Button>
                            <Button size="sm" variant="outline">Cœur</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notifications Interactives */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications Interactives
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Nouveau Live Interactif</Label>
                    <div className="mt-2 space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Mic className="w-4 h-4 mr-2" />
                        Q&A avec les Fans
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Music className="w-4 h-4 mr-2" />
                        Session Acoustique
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Users className="w-4 h-4 mr-2" />
                        Meet & Greet Virtuel
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Notifications Ciblées</Label>
                    <div className="mt-2 space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Crown className="w-4 h-4 mr-2" />
                        Abonnés Premium
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Heart className="w-4 h-4 mr-2" />
                        Fans Actifs
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Globe className="w-4 h-4 mr-2" />
                        Nouveaux Abonnés
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>



        {/* Onglet Paramètres */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Paramètres du Compte */}
            <Card>
              <CardHeader>
                <CardTitle>Paramètres du Compte</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Email</Label>
                    <Input value={user?.email || ''} disabled />
                  </div>
                  <div>
                    <Label>Nom complet</Label>
                    <Input value={user?.full_name || ''} disabled />
                  </div>
                  <div>
                    <Label>Rôle</Label>
                    <Input value={user?.role || ''} disabled />
                  </div>
                  <Button variant="outline">Modifier le Profil</Button>
                </div>
              </CardContent>
            </Card>

            {/* Gestion des Paiements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Gestion des Paiements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-600">Solde Disponible</span>
                    </div>
                    <div className="text-2xl font-bold text-green-600">125,000 FCFA</div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <CreditCard className="w-4 h-4 mr-2" />
                      Demander un Paiement
                    </Button>
                    <Button className="w-full" variant="outline">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Historique des Paiements
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Settings className="w-4 h-4 mr-2" />
                      Configurer Compte Bancaire
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <p>• Paiements traités par l'Administrateur</p>
                    <p>• Seuil minimum: 50,000 FCFA</p>
                    <p>• Délai de traitement: 3-5 jours ouvrables</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Paramètres de Sécurité */}
          <Card>
            <CardHeader>
              <CardTitle>Sécurité et Confidentialité</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Authentification à deux facteurs</h4>
                    <p className="text-sm text-muted-foreground">Sécurisez votre compte avec 2FA</p>
                  </div>
                  <Button variant="outline">Activer</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notifications de connexion</h4>
                    <p className="text-sm text-muted-foreground">Recevez des alertes pour les nouvelles connexions</p>
                  </div>
                  <Button variant="outline">Configurer</Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Partage de données</h4>
                    <p className="text-sm text-muted-foreground">Contrôlez qui peut voir vos statistiques</p>
                  </div>
                  <Button variant="outline">Gérer</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Diagnostic API */}
          <ApiDiagnostic />
        </TabsContent>
      </Tabs>

      {/* Lecteur Audio Flottant */}
      {showAudioPlayer && currentPlayingAudio && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-t border-gray-700 shadow-2xl z-50 p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                  {currentPlayingAudio.artist_image ? (
                    <img 
                      src={currentPlayingAudio.artist_image} 
                      alt={`${currentPlayingAudio.artist?.username || 'Artiste'}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                      <Music className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">{currentPlayingAudio.title}</h3>
                  <p className="text-sm text-muted-foreground">{currentPlayingAudio.artist?.username || 'Artiste'}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={closeAudioPlayer}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </Button>
            </div>
            <AudioPlayer
              audioUrl={currentPlayingAudio.audio_file}
              title={currentPlayingAudio.title}
              artist={currentPlayingAudio.artist?.username || 'Artiste'}
              onPlay={handleAudioPlay}
              onPause={handleAudioPause}
              onEnded={handleAudioEnded}
            />
          </div>
        </div>
      )}

      {/* Lecteur Vidéo Modal */}
      {showVideoPlayer && currentPlayingVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-6xl">
            <VideoPlayer
              video={currentPlayingVideo}
              onClose={closeVideoPlayer}
              showControls={true}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtistDashboard;
