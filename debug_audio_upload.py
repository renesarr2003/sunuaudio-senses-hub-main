#!/usr/bin/env python
import requests
import json
import time
import os

def test_audio_upload():
    """Test complet de l'upload d'audio"""
    print("🎵 Test de l'upload d'audio...")
    
    # Test 1: Vérifier que le backend répond
    try:
        response = requests.get("http://localhost:8000/api/audio/")
        print(f"✅ Backend audio accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible")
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
                "http://localhost:8000/api/token/",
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
                
                # Test avec des données minimales
                audio_data = {
                    "title": "Test Audio",
                    "description": "Audio de test",
                    "genre": "test",
                    "tags": ["test"],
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
                
            else:
                print(f"❌ Échec de la connexion: {login_response.text}")
                
        else:
            print(f"❌ Échec de la création d'artiste: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Exception lors du test: {e}")
        return False
    
    print("\n🎯 Instructions pour tester l'upload depuis le frontend:")
    print("1. Connectez-vous avec l'artiste créé:")
    print(f"   Email: {artist_data['email']}")
    print(f"   Mot de passe: {artist_data['password']}")
    print("2. Allez sur: http://localhost:8082/artist-dashboard")
    print("3. Essayez de publier un audio avec un vrai fichier")
    print("4. Vérifiez la console du navigateur pour les erreurs")
    
    return True

if __name__ == "__main__":
    success = test_audio_upload()
    if success:
        print("\n✅ Tests de diagnostic terminés!")
    else:
        print("\n❌ Certains tests ont échoué")

