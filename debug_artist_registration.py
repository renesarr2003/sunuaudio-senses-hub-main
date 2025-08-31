#!/usr/bin/env python
import requests
import json
import time

def debug_artist_registration():
    """Déboguer l'inscription d'artiste avec des données exactes"""
    print("🔍 Débogage de l'inscription d'artiste...")
    
    # Données de test exactes
    test_data = {
        "email": f"test.debug.{int(time.time())}@example.com",
        "username": f"test_debug_{int(time.time())}",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Test de débogage",
        "social_media": {
            "instagram": "@test_debug",
            "facebook": "test.debug.artist"
        }
    }
    
    print("📤 Données envoyées:")
    print(json.dumps(test_data, indent=2))
    
    try:
        response = requests.post(
            "http://localhost:8000/api/artists/register/",
            headers={"Content-Type": "application/json"},
            json=test_data
        )
        
        print(f"\n📊 Status Code: {response.status_code}")
        print(f"📋 Headers: {dict(response.headers)}")
        
        if response.status_code == 201:
            print("✅ Succès!")
            print("📄 Réponse:")
            print(json.dumps(response.json(), indent=2))
        else:
            print("❌ Erreur!")
            print("📄 Réponse d'erreur:")
            print(json.dumps(response.json(), indent=2))
            
    except Exception as e:
        print(f"❌ Exception: {e}")

if __name__ == "__main__":
    debug_artist_registration()

