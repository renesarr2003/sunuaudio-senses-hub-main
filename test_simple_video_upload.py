#!/usr/bin/env python3
"""
Test simple d'upload vidéo
"""

import requests
import json

def test_video_upload():
    """Test simple d'upload vidéo"""
    print("🎬 Test d'upload vidéo...")
    
    # Créer un fichier vidéo de test
    test_content = b"fake video content" * 100
    
    # Préparer les données
    data = {
        'title': 'Test Video Upload',
        'description': 'Test d\'upload vidéo',
        'genre': 'Test',
        'tags': json.dumps(['test', 'upload']),
        'is_premium': 'false',
        'price': '0',
        'license': 'standard'
    }
    
    files = {
        'video_file': ('test.mp4', test_content, 'video/mp4')
    }
    
    try:
        print("📤 Tentative d'upload vers /api/videos/...")
        response = requests.post('http://localhost:8000/api/videos/', data=data, files=files)
        
        print(f"📊 Status: {response.status_code}")
        print(f"📄 Response: {response.text[:200]}...")
        
        if response.status_code == 201:
            print("✅ Upload réussi!")
            result = response.json()
            print(f"   🎬 Vidéo créée avec l'ID: {result.get('id')}")
        else:
            print(f"❌ Erreur d'upload")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")

if __name__ == "__main__":
    test_video_upload()
