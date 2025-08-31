#!/usr/bin/env python
import requests
import json

def test_api_connection():
    """Test de connexion à l'API"""
    base_url = "http://localhost:8000/api"
    
    # Test 1: Vérifier si le serveur répond
    try:
        response = requests.get(f"{base_url}/")
        print(f"✅ Serveur accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Serveur non accessible")
        return
    
    # Test 2: Tentative de connexion avec l'utilisateur existant
    login_data = {
        "email": "renemalleysarr@gmail.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(
            f"{base_url}/token/",
            headers={"Content-Type": "application/json"},
            json=login_data
        )
        
        print(f"📊 Status Code: {response.status_code}")
        print(f"📄 Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Connexion réussie!")
            print(f"🔑 Access Token: {data.get('access', 'N/A')[:50]}...")
            print(f"👤 User: {data.get('user', {}).get('email', 'N/A')}")
        else:
            print("❌ Échec de connexion")
            
    except Exception as e:
        print(f"❌ Erreur: {e}")

if __name__ == "__main__":
    print("🧪 Test de connexion API...")
    test_api_connection() 