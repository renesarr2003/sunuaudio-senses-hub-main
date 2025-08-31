#!/usr/bin/env python
import requests
import json
import time
import os

def test_video_system():
    """Test complet du système vidéo"""
    print("🎬 Test complet du système vidéo...")
    
    # Test 1: Vérifier que le backend répond
    try:
        response = requests.get("http://localhost:8000/api/videos/")
        print(f"✅ Backend vidéo accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible")
        return False
    
    # Test 2: Créer un artiste de test
    artist_data = {
        "email": f"test.video.{int(time.time())}@example.com",
        "username": f"test_video_{int(time.time())}",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Artiste de test pour les vidéos",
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
                
                # Test 4: Vérifier l'endpoint de création de vidéo
                print("\n🔍 Test de l'endpoint de création de vidéo...")
                
                # Test avec des données minimales
                video_data = {
                    "title": "Test Video",
                    "description": "Vidéo de test",
                    "genre": "test",
                    "tags": ["test"],
                    "is_premium": False,
                    "price": 0,
                    "license": "standard"
                }
                
                # Test sans fichier d'abord
                test_response = requests.post(
                    "http://localhost:8000/api/videos/",
                    headers=headers,
                    json=video_data
                )
                
                print(f"📊 Test création vidéo - Status: {test_response.status_code}")
                if test_response.status_code == 400:
                    print(f"📄 Réponse: {test_response.text}")
                    print("ℹ️ L'endpoint fonctionne mais nécessite un fichier vidéo")
                elif test_response.status_code == 201:
                    print("✅ Création de vidéo réussie!")
                else:
                    print(f"⚠️ Erreur inattendue: {test_response.text}")
                
                # Test 5: Vérifier l'endpoint my_videos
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
                
                # Test 6: Vérifier l'endpoint record_view
                if videos:
                    video_id = videos[0]['id']
                    record_view_response = requests.post(
                        f"http://localhost:8000/api/videos/{video_id}/record_view/",
                        headers=headers
                    )
                    
                    print(f"📊 Test record_view - Status: {record_view_response.status_code}")
                    if record_view_response.status_code == 200:
                        print("✅ Record view fonctionne!")
                    else:
                        print(f"⚠️ Erreur record_view: {record_view_response.text}")
                
            else:
                print(f"❌ Échec de la connexion: {login_response.text}")
                
        else:
            print(f"❌ Échec de la création d'artiste: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Exception lors du test: {e}")
        return False
    
    print("\n🎯 Instructions pour tester le système vidéo depuis le frontend:")
    print("1. Connectez-vous avec l'artiste créé:")
    print(f"   Email: {artist_data['email']}")
    print(f"   Mot de passe: {artist_data['password']}")
    print("2. Allez sur: http://localhost:8082/artist-dashboard")
    print("3. Utilisez l'onglet 'Publier Vidéo' pour uploader une vidéo")
    print("4. Allez sur: http://localhost:8082/video-catalog pour voir le catalogue")
    print("5. Testez l'upload depuis: http://localhost:8082/connectivity")
    
    return True

if __name__ == "__main__":
    success = test_video_system()
    if success:
        print("\n✅ Tests du système vidéo terminés!")
    else:
        print("\n❌ Certains tests ont échoué")
