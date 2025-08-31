#!/usr/bin/env python3
"""
Test d'upload vidéo avec authentification
"""

import requests
import json

def login_and_upload():
    """Se connecter et uploader une vidéo"""
    print("🎬 Test d'upload vidéo avec authentification...")
    
    # 1. Se connecter
    login_data = {
        'email': 'test@example.com',
        'password': 'testpass123'
    }
    
    try:
        print("🔐 Tentative de connexion...")
        login_response = requests.post('http://localhost:8000/api/auth/login/', json=login_data)
        
        if login_response.status_code == 200:
            token_data = login_response.json()
            access_token = token_data.get('access')
            print("✅ Connexion réussie!")
            
            # 2. Upload vidéo avec token
            headers = {
                'Authorization': f'Bearer {access_token}',
                'Content-Type': 'multipart/form-data'
            }
            
            # Créer un fichier vidéo de test
            test_content = b"fake video content" * 100
            
            # Préparer les données
            data = {
                'title': 'Test Video Upload Auth',
                'description': 'Test d\'upload vidéo avec auth',
                'genre': 'Test',
                'tags': json.dumps(['test', 'auth', 'upload']),
                'is_premium': 'false',
                'price': '0',
                'license': 'standard'
            }
            
            files = {
                'video_file': ('test_auth.mp4', test_content, 'video/mp4')
            }
            
            print("📤 Tentative d'upload avec authentification...")
            upload_response = requests.post(
                'http://localhost:8000/api/videos/', 
                data=data, 
                files=files,
                headers={'Authorization': f'Bearer {access_token}'}
            )
            
            print(f"📊 Status: {upload_response.status_code}")
            print(f"📄 Response: {upload_response.text[:300]}...")
            
            if upload_response.status_code == 201:
                print("✅ Upload réussi!")
                result = upload_response.json()
                print(f"   🎬 Vidéo créée avec l'ID: {result.get('id')}")
                print(f"   📝 Titre: {result.get('title')}")
            else:
                print(f"❌ Erreur d'upload")
                
        else:
            print(f"❌ Erreur de connexion: {login_response.status_code}")
            print(f"📄 Response: {login_response.text}")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")

def test_without_auth():
    """Test sans authentification pour vérifier l'erreur 401"""
    print("\n🔓 Test sans authentification...")
    
    test_content = b"fake video content" * 50
    
    data = {
        'title': 'Test No Auth',
        'description': 'Test sans auth',
        'genre': 'Test',
        'tags': json.dumps(['test']),
        'is_premium': 'false',
        'price': '0',
        'license': 'standard'
    }
    
    files = {
        'video_file': ('test_no_auth.mp4', test_content, 'video/mp4')
    }
    
    try:
        response = requests.post('http://localhost:8000/api/videos/', data=data, files=files)
        print(f"📊 Status attendu: 401, obtenu: {response.status_code}")
        
        if response.status_code == 401:
            print("✅ Erreur 401 correcte - authentification requise")
        else:
            print(f"❌ Status inattendu: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")

if __name__ == "__main__":
    test_without_auth()
    login_and_upload()
