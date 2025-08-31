import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Square, 
  Settings, 
  Users, 
  Eye,
  Share2,
  MessageCircle,
  Crown,
  Clock
} from 'lucide-react';

interface LiveVideoStreamProps {
  liveId: number;
  title: string;
  isStreaming: boolean;
  onStartStream: () => void;
  onStopStream: () => void;
  viewerCount?: number;
  isPremium?: boolean;
  price?: number;
}

const LiveVideoStream: React.FC<LiveVideoStreamProps> = ({
  liveId,
  title,
  isStreaming,
  onStartStream,
  onStopStream,
  viewerCount = 0,
  isPremium = false,
  price = 0
}) => {
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [streamDuration, setStreamDuration] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [testResults, setTestResults] = useState({
    webRTC: false,
    mediaDevices: false,
    camera: false,
    microphone: false,
    permissions: false
  });
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const peerConnectionsRef = useRef<RTCPeerConnection[]>([]);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Configuration WebRTC
  const rtcConfig = {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ]
  };

  // Test des fonctionnalités du navigateur au chargement
  useEffect(() => {
    const runTests = async () => {
      const results = {
        webRTC: typeof RTCPeerConnection !== 'undefined',
        mediaDevices: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
        camera: false,
        microphone: false,
        permissions: false
      };
      
      setTestResults(results);
      console.log('🧪 Tests de compatibilité Live:', results);

      // Tester automatiquement l'accès à la caméra et au micro
      try {
        console.log('🔍 Test automatique de la caméra et micro...');
        const testStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true
        });
        
        const videoTrack = testStream.getVideoTracks()[0];
        const audioTrack = testStream.getAudioTracks()[0];
        
        setTestResults(prev => ({
          ...prev,
          camera: !!videoTrack,
          microphone: !!audioTrack,
          permissions: true
        }));
        
        // Arrêter le stream de test
        testStream.getTracks().forEach(track => track.stop());
        
        console.log('✅ Test automatique réussi');
        console.log('📹 Caméra:', videoTrack ? 'OK' : 'Non disponible');
        console.log('🎤 Micro:', audioTrack ? 'OK' : 'Non disponible');
        
      } catch (err) {
        console.log('⚠️ Test automatique échoué, permissions nécessaires');
        setTestResults(prev => ({
          ...prev,
          camera: false,
          microphone: false,
          permissions: false
        }));
      }
    };

    runTests();
  }, []);

  // Démarrer le stream
  const startStream = useCallback(async () => {
    try {
      setIsConnecting(true);
      setError(null);

      console.log('🎥 Démarrage du stream vidéo...');

      // Demander d'abord l'accès à la caméra
      let stream: MediaStream;
      
      try {
        // Essayer avec vidéo et audio
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 }
          },
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      } catch (videoError) {
        console.log('❌ Erreur vidéo+audio, essai vidéo seule...');
        try {
          // Essayer avec vidéo seulement
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              width: { ideal: 1280 },
              height: { ideal: 720 },
              frameRate: { ideal: 30 }
            }
          });
        } catch (videoOnlyError) {
          console.log('❌ Erreur vidéo seule, essai audio seule...');
          // Essayer avec audio seulement
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true
            }
          });
        }
      }

      streamRef.current = stream;

      // Afficher le stream local
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      // Vérifier les tracks et mettre à jour les résultats de test
      const videoTrack = stream.getVideoTracks()[0];
      const audioTrack = stream.getAudioTracks()[0];

      setIsVideoEnabled(!!videoTrack);
      setIsAudioEnabled(!!audioTrack);

      // Mettre à jour les résultats de test
      setTestResults(prev => ({
        ...prev,
        camera: !!videoTrack,
        microphone: !!audioTrack,
        permissions: true
      }));

      console.log('✅ Test de stream réussi');
      console.log('📹 Caméra:', videoTrack ? 'OK' : 'Non disponible');
      console.log('🎤 Micro:', audioTrack ? 'OK' : 'Non disponible');

             // Créer les connexions WebRTC pour les viewers
       await createPeerConnections(stream);

       // Démarrer l'enregistrement automatique
       startRecording(stream);

       // Démarrer le compteur de durée
       const startTime = Date.now();
       durationIntervalRef.current = setInterval(() => {
         setStreamDuration(Math.floor((Date.now() - startTime) / 1000));
       }, 1000);

      setIsConnecting(false);
      onStartStream();

      console.log('✅ Stream démarré avec succès');

    } catch (err: any) {
      console.error('❌ Erreur lors du démarrage du stream:', err);
      setError(err.message || 'Erreur lors du démarrage du stream');
      
      // Mettre à jour les résultats de test en cas d'erreur
      setTestResults(prev => ({
        ...prev,
        camera: false,
        microphone: false,
        permissions: false
      }));
      
      setIsConnecting(false);
    }
  }, [onStartStream]);

  // Arrêter le stream
  const stopStream = useCallback(() => {
    try {
      console.log('⏹️ Arrêt du stream...');

      // Arrêter le stream local
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }

      // Fermer les connexions WebRTC
      peerConnectionsRef.current.forEach(pc => {
        pc.close();
      });
      peerConnectionsRef.current = [];

             // Arrêter l'enregistrement
       stopRecording();

       // Arrêter le compteur de durée
       if (durationIntervalRef.current) {
         clearInterval(durationIntervalRef.current);
         durationIntervalRef.current = null;
       }

       // Vider la vidéo
       if (videoRef.current) {
         videoRef.current.srcObject = null;
       }

      setStreamDuration(0);
      onStopStream();

      console.log('✅ Stream arrêté avec succès');

    } catch (err) {
      console.error('❌ Erreur lors de l\'arrêt du stream:', err);
    }
  }, [onStopStream]);

  // Créer les connexions WebRTC
  const createPeerConnections = async (stream: MediaStream) => {
    try {
      // Simuler des viewers (en production, cela viendrait du serveur)
      const viewerCount = Math.floor(Math.random() * 10) + 1;
      
      for (let i = 0; i < viewerCount; i++) {
        const pc = new RTCPeerConnection(rtcConfig);
        
        // Ajouter les tracks du stream
        stream.getTracks().forEach(track => {
          pc.addTrack(track, stream);
        });

        // Gérer les candidats ICE
        pc.onicecandidate = (event) => {
          if (event.candidate) {
            console.log('ICE candidate:', event.candidate);
            // En production, envoyer le candidat au serveur
          }
        };

        // Gérer les changements de connexion
        pc.onconnectionstatechange = () => {
          console.log('Connection state:', pc.connectionState);
        };

        peerConnectionsRef.current.push(pc);
      }

      console.log(`✅ ${viewerCount} connexions WebRTC créées`);

    } catch (err) {
      console.error('❌ Erreur lors de la création des connexions WebRTC:', err);
    }
  };

  // Basculer la vidéo
  const toggleVideo = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
      }
    }
  };

  // Basculer l'audio
  const toggleAudio = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
      }
    }
  };

     // Démarrer l'enregistrement
   const startRecording = (stream: MediaStream) => {
     try {
       console.log('🎥 Démarrage de l\'enregistrement...');
       
       const mediaRecorder = new MediaRecorder(stream, {
         mimeType: 'video/webm;codecs=vp9,opus'
       });
       
       const chunks: Blob[] = [];
       
       mediaRecorder.ondataavailable = (event) => {
         if (event.data.size > 0) {
           chunks.push(event.data);
         }
       };
       
       mediaRecorder.onstop = () => {
         const blob = new Blob(chunks, { type: 'video/webm' });
         setRecordedBlob(blob);
         console.log('✅ Enregistrement terminé, taille:', blob.size);
       };
       
       mediaRecorder.start(1000); // Enregistrer par segments de 1 seconde
       mediaRecorderRef.current = mediaRecorder;
       setIsRecording(true);
       
       // Démarrer le compteur d'enregistrement
       const startTime = Date.now();
       recordingIntervalRef.current = setInterval(() => {
         setRecordingDuration(Math.floor((Date.now() - startTime) / 1000));
       }, 1000);
       
       console.log('✅ Enregistrement démarré');
     } catch (err) {
       console.error('❌ Erreur lors du démarrage de l\'enregistrement:', err);
     }
   };

   // Arrêter l'enregistrement
   const stopRecording = () => {
     if (mediaRecorderRef.current && isRecording) {
       mediaRecorderRef.current.stop();
       setIsRecording(false);
       
       if (recordingIntervalRef.current) {
         clearInterval(recordingIntervalRef.current);
         recordingIntervalRef.current = null;
       }
       
       console.log('⏹️ Enregistrement arrêté');
     }
   };

   // Télécharger l'enregistrement
   const downloadRecording = () => {
     if (recordedBlob) {
       const url = URL.createObjectURL(recordedBlob);
       const a = document.createElement('a');
       a.href = url;
       a.download = `live-${title}-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.webm`;
       document.body.appendChild(a);
       a.click();
       document.body.removeChild(a);
       URL.revokeObjectURL(url);
       console.log('📥 Enregistrement téléchargé');
     }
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

     // Nettoyer à la fermeture
   useEffect(() => {
     return () => {
       if (durationIntervalRef.current) {
         clearInterval(durationIntervalRef.current);
       }
       if (recordingIntervalRef.current) {
         clearInterval(recordingIntervalRef.current);
       }
       if (streamRef.current) {
         streamRef.current.getTracks().forEach(track => track.stop());
       }
       if (mediaRecorderRef.current && isRecording) {
         mediaRecorderRef.current.stop();
       }
     };
   }, [isRecording]);

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-xl">{title}</CardTitle>
            {isStreaming && (
              <Badge variant="destructive" className="animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                EN DIRECT
              </Badge>
            )}
            {isPremium && (
              <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                <Crown className="w-3 h-3 mr-1" />
                Premium {price} FCFA
              </Badge>
            )}
          </div>
          
                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
             {isStreaming && (
               <>
                 <div className="flex items-center gap-1">
                   <Users className="w-4 h-4" />
                   <span>{viewerCount} spectateurs</span>
                 </div>
                 <div className="flex items-center gap-1">
                   <Clock className="w-4 h-4" />
                   <span>{formatDuration(streamDuration)}</span>
                 </div>
                 {isRecording && (
                   <div className="flex items-center gap-1 text-red-500">
                     <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                     <span>Enregistrement {formatDuration(recordingDuration)}</span>
                   </div>
                 )}
               </>
             )}
           </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
                 {/* Résultats des tests de compatibilité */}
         <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
           {/* Bouton pour forcer l'accès à la caméra */}
           {!testResults.camera && !testResults.microphone && (
             <div className="col-span-full mb-4">
               <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                 <div className="flex items-center justify-between">
                   <div>
                     <h4 className="font-semibold text-yellow-800 mb-1">⚠️ Accès caméra/micro requis</h4>
                     <p className="text-sm text-yellow-600">
                       Cliquez sur "Autoriser l'accès" pour activer votre caméra et micro
                     </p>
                   </div>
                   <Button
                     onClick={async () => {
                       try {
                         console.log('🔐 Demande d\'accès à la caméra et micro...');
                         const stream = await navigator.mediaDevices.getUserMedia({
                           video: true,
                           audio: true
                         });
                         
                         const videoTrack = stream.getVideoTracks()[0];
                         const audioTrack = stream.getAudioTracks()[0];
                         
                         setTestResults(prev => ({
                           ...prev,
                           camera: !!videoTrack,
                           microphone: !!audioTrack,
                           permissions: true
                         }));
                         
                         // Arrêter le stream de test
                         stream.getTracks().forEach(track => track.stop());
                         
                         console.log('✅ Accès autorisé');
                       } catch (err) {
                         console.error('❌ Accès refusé:', err);
                         alert('Veuillez autoriser l\'accès à la caméra et au micro pour continuer.');
                       }
                     }}
                     className="bg-yellow-600 hover:bg-yellow-700 text-white"
                     size="sm"
                   >
                     🔐 Autoriser l'accès
                   </Button>
                 </div>
               </div>
             </div>
           )}
          <div className="text-center p-3 border rounded-lg bg-gray-50">
            <div className="flex justify-center mb-2">
              {testResults.webRTC ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : (
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✗</span>
                </div>
              )}
            </div>
            <p className="text-sm font-medium">WebRTC</p>
            <p className="text-xs text-muted-foreground">
              {testResults.webRTC ? 'Supporté' : 'Non supporté'}
            </p>
          </div>

          <div className="text-center p-3 border rounded-lg bg-gray-50">
            <div className="flex justify-center mb-2">
              {testResults.mediaDevices ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : (
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✗</span>
                </div>
              )}
            </div>
            <p className="text-sm font-medium">MediaDevices</p>
            <p className="text-xs text-muted-foreground">
              {testResults.mediaDevices ? 'Disponible' : 'Non disponible'}
            </p>
          </div>

          <div className="text-center p-3 border rounded-lg bg-gray-50">
            <div className="flex justify-center mb-2">
              {testResults.camera ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : (
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✗</span>
                </div>
              )}
            </div>
            <p className="text-sm font-medium">Caméra</p>
            <p className="text-xs text-muted-foreground">
              {testResults.camera ? 'Détectée' : 'Non détectée'}
            </p>
          </div>

          <div className="text-center p-3 border rounded-lg bg-gray-50">
            <div className="flex justify-center mb-2">
              {testResults.microphone ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : (
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✗</span>
                </div>
              )}
            </div>
            <p className="text-sm font-medium">Microphone</p>
            <p className="text-xs text-muted-foreground">
              {testResults.microphone ? 'Détecté' : 'Non détecté'}
            </p>
          </div>

          <div className="text-center p-3 border rounded-lg bg-gray-50">
            <div className="flex justify-center mb-2">
              {testResults.permissions ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              ) : (
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">!</span>
                </div>
              )}
            </div>
            <p className="text-sm font-medium">Permissions</p>
            <p className="text-xs text-muted-foreground">
              {testResults.permissions ? 'Autorisées' : 'En attente'}
            </p>
          </div>
        </div>

        {/* Zone vidéo */}
        <div className="relative bg-black rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-64 md:h-96 object-cover"
            autoPlay
            muted
            playsInline
          />
          
          {/* Overlay quand pas de stream */}
          {!isStreaming && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="text-center text-white">
                <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold mb-2">Prêt à diffuser</p>
                <p className="text-sm opacity-75">
                  Cliquez sur "Démarrer" pour commencer votre live
                </p>
              </div>
            </div>
          )}

          {/* Indicateurs de statut */}
          {isStreaming && (
            <div className="absolute top-4 left-4 flex gap-2">
              {!isVideoEnabled && (
                <Badge variant="secondary" className="bg-red-600">
                  <VideoOff className="w-3 h-3 mr-1" />
                  Caméra OFF
                </Badge>
              )}
              {!isAudioEnabled && (
                <Badge variant="secondary" className="bg-red-600">
                  <MicOff className="w-3 h-3 mr-1" />
                  Micro OFF
                </Badge>
              )}
            </div>
          )}

          {/* Contrôles de stream */}
          {isStreaming && (
            <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
              <Button
                variant={isVideoEnabled ? "default" : "destructive"}
                size="sm"
                onClick={toggleVideo}
                className="flex items-center gap-1"
              >
                {isVideoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                {isVideoEnabled ? 'Caméra' : 'Caméra OFF'}
              </Button>
              
              <Button
                variant={isAudioEnabled ? "default" : "destructive"}
                size="sm"
                onClick={toggleAudio}
                className="flex items-center gap-1"
              >
                {isAudioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                {isAudioEnabled ? 'Micro' : 'Micro OFF'}
              </Button>
            </div>
          )}
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

                 {/* Contrôles principaux */}
         <div className="flex justify-center gap-4">
           {!isStreaming ? (
             <Button
               onClick={startStream}
               disabled={isConnecting || (!testResults.camera && !testResults.microphone)}
               className="flex items-center gap-2 px-8"
               size="lg"
             >
               {isConnecting ? (
                 <>
                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                   Démarrage...
                 </>
               ) : !testResults.camera && !testResults.microphone ? (
                 <>
                   <Video className="w-5 h-5" />
                   Autoriser d'abord la caméra
                 </>
               ) : (
                 <>
                   <Video className="w-5 h-5" />
                   Démarrer le Live
                 </>
               )}
             </Button>
          ) : (
            <Button
              variant="destructive"
              onClick={stopStream}
              className="flex items-center gap-2 px-8"
              size="lg"
            >
              <Square className="w-5 h-5" />
              Arrêter le Live
            </Button>
          )}
        </div>

                 {/* Actions supplémentaires */}
         <div className="flex justify-center gap-2">
           <Button variant="outline" size="sm">
             <Settings className="w-4 h-4 mr-1" />
             Paramètres
           </Button>
           <Button variant="outline" size="sm">
             <Share2 className="w-4 h-4 mr-1" />
             Partager
           </Button>
           <Button variant="outline" size="sm">
             <MessageCircle className="w-4 h-4 mr-1" />
             Chat
           </Button>
         </div>

         {/* Télécharger l'enregistrement */}
         {recordedBlob && !isStreaming && (
           <div className="bg-green-50 border border-green-200 rounded-lg p-4">
             <div className="flex items-center justify-between">
               <div>
                 <h4 className="font-semibold text-green-800 mb-1">✅ Enregistrement terminé</h4>
                 <p className="text-sm text-green-600">
                   Votre live a été enregistré ({Math.round(recordedBlob.size / 1024 / 1024)} MB)
                 </p>
               </div>
               <Button
                 onClick={downloadRecording}
                 className="bg-green-600 hover:bg-green-700 text-white"
                 size="sm"
               >
                 📥 Télécharger
               </Button>
             </div>
           </div>
         )}

        {/* Informations techniques */}
        {isStreaming && (
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Informations techniques</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Résolution:</span>
                <p className="font-medium">1280x720</p>
              </div>
              <div>
                <span className="text-muted-foreground">FPS:</span>
                <p className="font-medium">30</p>
              </div>
              <div>
                <span className="text-muted-foreground">Connexions:</span>
                <p className="font-medium">{peerConnectionsRef.current.length}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Qualité:</span>
                <p className="font-medium text-green-600">HD</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveVideoStream;
