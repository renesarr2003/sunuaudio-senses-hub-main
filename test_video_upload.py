#!/usr/bin/env python3
"""
Script de test pour diagnostiquer le problème d'upload vidéo
"""

import requests
import json
import os
from pathlib import Path

# Configuration
BASE_URL = "http://localhost:8000"
API_BASE = f"{BASE_URL}/api"

def test_video_endpoints():
    """Test des endpoints vidéo"""
    print("🎬 Test des endpoints vidéo...")
    
    # Test 1: Vérifier si l'endpoint vidéo existe
    try:
        response = requests.get(f"{API_BASE}/videos/")
        print(f"✅ GET /api/videos/ - Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"   📊 {len(data)} vidéos trouvées")
    except Exception as e:
        print(f"❌ Erreur GET /api/videos/: {e}")
    
    # Test 2: Vérifier l'endpoint my_videos
    try:
        response = requests.get(f"{API_BASE}/videos/my_videos/")
        print(f"✅ GET /api/videos/my_videos/ - Status: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"   📊 {len(data)} vidéos trouvées")
    except Exception as e:
        print(f"❌ Erreur GET /api/videos/my_videos/: {e}")

def test_video_upload():
    """Test de l'upload vidéo"""
    print("\n🎬 Test de l'upload vidéo...")
    
    # Créer un fichier vidéo de test (1KB)
    test_video_path = "test_video.mp4"
    with open(test_video_path, "wb") as f:
        f.write(b"fake video content" * 50)  # ~850 bytes
    
    try:
        # Préparer les données
        data = {
            'title': 'Test Video',
            'description': 'Vidéo de test',
            'genre': 'Test',
            'tags': json.dumps(['test', 'video']),
            'is_premium': 'false',
            'price': '0',
            'license': 'standard'
        }
        
        files = {
            'video_file': ('test_video.mp4', open(test_video_path, 'rb'), 'video/mp4')
        }
        
        print("📤 Tentative d'upload...")
        response = requests.post(f"{API_BASE}/videos/", data=data, files=files)
        
        print(f"📊 Status: {response.status_code}")
        print(f"📄 Headers: {dict(response.headers)}")
        
        if response.status_code == 201:
            print("✅ Upload réussi!")
            result = response.json()
            print(f"   🎬 Vidéo créée avec l'ID: {result.get('id')}")
        else:
            print(f"❌ Erreur d'upload: {response.text}")
            
    except Exception as e:
        print(f"❌ Erreur lors du test d'upload: {e}")
    finally:
        # Nettoyer le fichier de test
        if os.path.exists(test_video_path):
            os.remove(test_video_path)

def test_backend_status():
    """Test du statut du backend"""
    print("\n🔍 Test du statut du backend...")
    
    try:
        response = requests.get(f"{BASE_URL}/admin/")
        print(f"✅ Backend accessible - Status: {response.status_code}")
    except Exception as e:
        print(f"❌ Backend non accessible: {e}")
        return False
    
    return True

def test_media_configuration():
    """Test de la configuration des médias"""
    print("\n📁 Test de la configuration des médias...")
    
    try:
        # Test d'accès au dossier media
        media_url = f"{BASE_URL}/media/"
        response = requests.get(media_url)
        print(f"✅ Media URL accessible - Status: {response.status_code}")
    except Exception as e:
        print(f"❌ Media URL non accessible: {e}")

def main():
    """Fonction principale"""
    print("🎬 Diagnostic du système d'upload vidéo")
    print("=" * 50)
    
    # Test 1: Vérifier que le backend est accessible
    if not test_backend_status():
        print("❌ Backend non accessible. Vérifiez que le serveur Django est démarré.")
        return
    
    # Test 2: Vérifier la configuration des médias
    test_media_configuration()
    
    # Test 3: Tester les endpoints vidéo
    test_video_endpoints()
    
    # Test 4: Tester l'upload
    test_video_upload()
    
    print("\n" + "=" * 50)
    print("✅ Diagnostic terminé")

if __name__ == "__main__":
    main()
