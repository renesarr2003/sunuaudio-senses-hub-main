#!/usr/bin/env python
import requests
import json

def test_artist_connection():
    """Test de connexion à l'API des artistes"""
    base_url = "http://localhost:8000/api"
    
    print("🧪 Test de connectivité des artistes...")
    
    # Test 1: Vérifier si le serveur répond
    try:
        response = requests.get(f"{base_url}/artists/")
        print(f"✅ Serveur accessible: {response.status_code}")
        if response.status_code == 401:
            print("📝 Endpoint protégé (authentification requise) - C'est normal")
    except requests.exceptions.ConnectionError:
        print("❌ Serveur non accessible")
        return
    
    # Test 2: Inscription d'un artiste de test
    artist_data = {
        "email": "test.artist.connectivity@example.com",
        "username": "test_connectivity_artist",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Artiste de test pour vérifier la connectivité",
        "social_media": {
            "instagram": "@test_connectivity",
            "facebook": "test.connectivity.artist"
        }
    }
    
    try:
        response = requests.post(
            f"{base_url}/artists/register/",
            headers={"Content-Type": "application/json"},
            json=artist_data
        )
        
        print(f"📊 Status Code: {response.status_code}")
        print(f"📄 Response: {response.text}")
        
        if response.status_code == 201:
            data = response.json()
            print("✅ Inscription d'artiste réussie!")
            print(f"👤 User ID: {data.get('user_id', 'N/A')}")
            print(f"🎨 Artist ID: {data.get('artist_id', 'N/A')}")
            print(f"📧 Email: {data.get('email', 'N/A')}")
            print(f"🎭 Role: {data.get('role', 'N/A')}")
        else:
            print("❌ Échec de l'inscription d'artiste")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
    
    # Test 3: Tentative de récupération des artistes (sans authentification)
    try:
        response = requests.get(
            f"{base_url}/artists/",
            headers={"Content-Type": "application/json"}
        )
        
        print(f"\n📊 Test liste artistes - Status: {response.status_code}")
        if response.status_code == 401:
            print("✅ Protection d'authentification fonctionne correctement")
        else:
            print(f"⚠️  Réponse inattendue: {response.text}")
            
    except Exception as e:
        print(f"❌ Erreur lors du test de liste: {e}")

if __name__ == "__main__":
    test_artist_connection()


