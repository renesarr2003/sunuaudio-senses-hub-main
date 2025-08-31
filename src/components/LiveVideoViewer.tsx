import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Heart, 
  Share2, 
  MessageCircle,
  Users,
  Crown,
  Clock,
  Send,
  Gift
} from 'lucide-react';

interface LiveVideoViewerProps {
  liveId: number;
  title: string;
  artistName: string;
  isPremium: boolean;
  price: number;
  streamUrl?: string;
  onClose?: () => void;
}

interface ChatMessage {
  id: number;
  user: string;
  message: string;
  timestamp: string;
  isTip?: boolean;
  tipAmount?: number;
}

const LiveVideoViewer: React.FC<LiveVideoViewerProps> = ({
  liveId,
  title,
  artistName,
  isPremium,
  price,
  streamUrl,
  onClose
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [viewerCount, setViewerCount] = useState(0);
  const [streamDuration, setStreamDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Configuration WebRTC
  const rtcConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ]
  };

  // Simuler la réception du stream
  useEffect(() => {
    // Simuler le démarrage du stream
    const startTime = Date.now();
    durationIntervalRef.current = setInterval(() => {
      setStreamDuration(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    // Simuler des viewers qui rejoignent
    setViewerCount(Math.floor(Math.random() * 100) + 50);

    // Simuler des messages de chat
    const mockMessages: ChatMessage[] = [
      {
        id: 1,
        user: 'fan1',
        message: 'Super concert ! 🎵',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        user: 'fan2',
        message: 'J\'adore cette chanson !',
        timestamp: new Date().toISOString()
      },
      {
        id: 3,
        user: 'fan3',
        message: 'Merci pour ce live !',
        timestamp: new Date().toISOString(),
        isTip: true,
        tipAmount: 1000
      }
    ];
    setChatMessages(mockMessages);

    // Simuler la connexion WebRTC
    simulateWebRTCConnection();

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
    };
  }, []);

  // Simuler la connexion WebRTC
  const simulateWebRTCConnection = async () => {
    try {
      console.log('🔗 Connexion au stream...');
      
      // Créer une connexion WebRTC simulée
      const pc = new RTCPeerConnection(rtcConfig);
      peerConnectionRef.current = pc;

      // Simuler la réception du stream
      pc.ontrack = (event) => {
        console.log('📹 Stream reçu:', event.streams[0]);
        if (videoRef.current && event.streams[0]) {
          videoRef.current.srcObject = event.streams[0];
          setIsPlaying(true);
        }
      };

      // Simuler la création d'une offre
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      console.log('✅ Connexion WebRTC établie');

    } catch (err) {
      console.error('❌ Erreur de connexion WebRTC:', err);
      setError('Erreur de connexion au stream');
    }
  };

  // Basculer la lecture
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Basculer le son
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  // Plein écran
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  // Envoyer un message
  const sendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now(),
        user: 'moi',
        message: chatMessage,
        timestamp: new Date().toISOString()
      };
      setChatMessages(prev => [...prev, newMessage]);
      setChatMessage('');
    }
  };

  // Envoyer un tip
  const sendTip = (amount: number) => {
    const tipMessage: ChatMessage = {
      id: Date.now(),
      user: 'moi',
      message: `💝 Tip de ${amount} FCFA`,
      timestamp: new Date().toISOString(),
      isTip: true,
      tipAmount: amount
    };
    setChatMessages(prev => [...prev, tipMessage]);
  };

  // Basculer le like
  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  // Formater la durée
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-7xl h-full max-h-[90vh] flex flex-col">
        <CardHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl">{title}</CardTitle>
              <Badge variant="destructive" className="animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                EN DIRECT
              </Badge>
              {isPremium && (
                <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                  <Crown className="w-3 h-3 mr-1" />
                  Premium {price} FCFA
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{viewerCount} spectateurs</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(streamDuration)}</span>
              </div>
              {onClose && (
                <Button variant="ghost" size="sm" onClick={onClose}>
                  ✕
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex gap-4 overflow-hidden">
          {/* Zone vidéo principale */}
          <div className="flex-1 flex flex-col">
            <div className="relative bg-black rounded-lg overflow-hidden flex-1">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                playsInline
                onClick={togglePlay}
              />
              
              {/* Overlay de contrôles */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={togglePlay}
                      className="text-white hover:bg-white/20"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleMute}
                      className="text-white hover:bg-white/20"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleFullscreen}
                      className="text-white hover:bg-white/20"
                    >
                      <Maximize className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Message d'erreur */}
              {error && (
                <div className="absolute top-4 left-4 right-4 bg-red-600 text-white p-3 rounded-lg">
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </div>

            {/* Actions sous la vidéo */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-2">
                <Button
                  variant={isLiked ? "default" : "outline"}
                  size="sm"
                  onClick={toggleLike}
                  className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
                  {isLiked ? "Aimé" : "J'aime"}
                </Button>
                
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-1" />
                  Partager
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendTip(500)}
                >
                  <Gift className="w-4 h-4 mr-1" />
                  500 FCFA
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => sendTip(1000)}
                >
                  <Gift className="w-4 h-4 mr-1" />
                  1000 FCFA
                </Button>
              </div>
            </div>
          </div>

          {/* Chat */}
          {showChat && (
            <div className="w-80 flex flex-col border-l">
              <div className="p-4 border-b">
                <h3 className="font-semibold flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Chat en direct
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((message) => (
                  <div key={message.id} className={`${message.isTip ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50'} rounded-lg p-3`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{message.user}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm">{message.message}</p>
                    {message.isTip && message.tipAmount && (
                      <div className="mt-1 text-xs text-yellow-600 font-medium">
                        💝 Tip de {message.tipAmount} FCFA
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Écrivez votre message..."
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1"
                  />
                  <Button size="sm" onClick={sendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LiveVideoViewer;
