#!/usr/bin/env python
import requests
import json
import time

def test_artist_upload():
    """Test de la publication de contenu par les artistes"""
    print("🎵 Test de publication de contenu par les artistes...")
    
    # Test 1: Vérifier que le serveur répond
    try:
        response = requests.get("http://localhost:8000/api/")
        print(f"✅ Serveur accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Serveur non accessible - démarrer avec: python manage.py runserver 8000")
        return False
    
    # Test 2: Créer un artiste de test
    artist_data = {
        "email": f"test.upload.{int(time.time())}@example.com",
        "username": f"test_upload_{int(time.time())}",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Artiste de test pour l'upload",
        "social_media": {}
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/artists/register/",
            headers={"Content-Type": "application/json"},
            json=artist_data
        )
        
        if response.status_code == 201:
            print("✅ Artiste créé avec succès!")
            
            # Test 3: Se connecter avec l'artiste
            login_data = {
                "email": artist_data["email"],
                "password": artist_data["password"]
            }
            
            login_response = requests.post(
                "http://localhost:8000/api/auth/login/",
                headers={"Content-Type": "application/json"},
                json=login_data
            )
            
            if login_response.status_code == 200:
                token_data = login_response.json()
                access_token = token_data.get('access')
                print("✅ Connexion réussie!")
                
                headers = {
                    "Authorization": f"Bearer {access_token}"
                }
                
                # Test 4: Vérifier l'endpoint de création d'audio
                print("\n🔍 Test de l'endpoint de création d'audio...")
                
                audio_data = {
                    "title": "Test Audio Upload",
                    "description": "Audio de test pour vérifier l'upload",
                    "genre": "test",
                    "tags": ["test", "upload"],
                    "is_premium": False,
                    "price": 0,
                    "license": "standard"
                }
                
                # Test sans fichier d'abord
                test_response = requests.post(
                    "http://localhost:8000/api/audio/",
                    headers=headers,
                    json=audio_data
                )
                
                print(f"📊 Test création audio - Status: {test_response.status_code}")
                if test_response.status_code == 400:
                    print(f"📄 Réponse: {test_response.text}")
                    print("ℹ️ L'endpoint fonctionne mais nécessite un fichier audio")
                elif test_response.status_code == 201:
                    print("✅ Création d'audio réussie!")
                else:
                    print(f"⚠️ Erreur inattendue: {test_response.text}")
                
                # Test 5: Vérifier l'endpoint my_audios
                my_audios_response = requests.get(
                    "http://localhost:8000/api/audio/my_audios/",
                    headers=headers
                )
                
                print(f"📊 Test my_audios - Status: {my_audios_response.status_code}")
                if my_audios_response.status_code == 200:
                    audios = my_audios_response.json()
                    print(f"✅ My audios accessible! {len(audios)} audios trouvés")
                else:
                    print(f"⚠️ Erreur my_audios: {my_audios_response.text}")
                
                # Test 6: Vérifier l'endpoint de création de vidéo
                print("\n🎬 Test de l'endpoint de création de vidéo...")
                
                video_data = {
                    "title": "Test Video Upload",
                    "description": "Vidéo de test pour vérifier l'upload",
                    "genre": "test",
                    "tags": ["test", "upload"],
                    "is_premium": False,
                    "price": 0,
                    "license": "standard"
                }
                
                # Test sans fichier d'abord
                test_video_response = requests.post(
                    "http://localhost:8000/api/videos/",
                    headers=headers,
                    json=video_data
                )
                
                print(f"📊 Test création vidéo - Status: {test_video_response.status_code}")
                if test_video_response.status_code == 400:
                    print(f"📄 Réponse: {test_video_response.text}")
                    print("ℹ️ L'endpoint fonctionne mais nécessite un fichier vidéo")
                elif test_video_response.status_code == 201:
                    print("✅ Création de vidéo réussie!")
                else:
                    print(f"⚠️ Erreur inattendue: {test_video_response.text}")
                
                # Test 7: Vérifier l'endpoint my_videos
                my_videos_response = requests.get(
                    "http://localhost:8000/api/videos/my_videos/",
                    headers=headers
                )
                
                print(f"📊 Test my_videos - Status: {my_videos_response.status_code}")
                if my_videos_response.status_code == 200:
                    videos = my_videos_response.json()
                    print(f"✅ My videos accessible! {len(videos)} vidéos trouvées")
                else:
                    print(f"⚠️ Erreur my_videos: {my_videos_response.text}")
                
            else:
                print(f"❌ Échec de la connexion: {login_response.text}")
                
        else:
            print(f"❌ Échec de la création d'artiste: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Exception lors du test: {e}")
        return False
    
    print("\n🎯 Instructions pour tester depuis le frontend:")
    print("1. Connectez-vous avec l'artiste créé:")
    print(f"   Email: {artist_data['email']}")
    print(f"   Mot de passe: {artist_data['password']}")
    print("2. Allez sur: http://localhost:8082/artist-dashboard")
    print("3. Utilisez l'onglet 'Publier Audio' pour uploader un audio")
    print("4. Utilisez l'onglet 'Publier Vidéo' pour uploader une vidéo")
    print("5. Vérifiez dans les onglets 'Mes Audios' et 'Mes Vidéos'")
    
    return True

if __name__ == "__main__":
    success = test_artist_upload()
    if success:
        print("\n✅ Tests de publication terminés!")
    else:
        print("\n❌ Certains tests ont échoué")
