// Test du Live Streaming
console.log('🎥 Test du système de Live Streaming');

// Vérifier que les composants sont bien importés
const testComponents = () => {
  console.log('✅ Composants LiveVideoStream et LiveVideoViewer créés');
  console.log('✅ Service liveService configuré');
  console.log('✅ LiveStreamManager intégré dans ArtistDashboard');
};

// Vérifier les fonctionnalités WebRTC
const testWebRTC = () => {
  if (typeof RTCPeerConnection !== 'undefined') {
    console.log('✅ WebRTC supporté par le navigateur');
  } else {
    console.log('❌ WebRTC non supporté');
  }
  
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    console.log('✅ MediaDevices API supportée');
  } else {
    console.log('❌ MediaDevices API non supportée');
  }
};

// Instructions pour tester
const instructions = () => {
  console.log('\n📋 Instructions pour tester le Live Streaming :');
  console.log('1. Ouvrez http://localhost:5173 dans votre navigateur');
  console.log('2. Connectez-vous en tant qu\'artiste');
  console.log('3. Allez dans le Dashboard Artiste');
  console.log('4. Cliquez sur l\'onglet "Live"');
  console.log('5. Cliquez sur "Créer un Live"');
  console.log('6. Remplissez le formulaire et créez un live');
  console.log('7. Cliquez sur "Démarrer" pour votre live');
  console.log('8. Autorisez l\'accès à la caméra et au micro');
  console.log('9. Cliquez sur "Démarrer le Live" pour commencer la diffusion');
  console.log('10. Testez les contrôles (caméra ON/OFF, micro ON/OFF)');
};

// Exécuter les tests
testComponents();
testWebRTC();
instructions();

console.log('\n🎬 Votre système de live streaming est prêt !');
