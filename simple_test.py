#!/usr/bin/env python3
import urllib.request
import urllib.parse
import json

def test_login():
    """Test de connexion simple"""
    
    url = "http://localhost:8000/api/auth/login/"
    
    # Données de test
    data = {
        "username": "Stagekanate@gmail.com",
        "password": "sarr2003"
    }
    
    print("🔐 Test de connexion")
    print(f"URL: {url}")
    print(f"Données: {data}")
    
    try:
        # Préparer la requête
        data_bytes = json.dumps(data).encode('utf-8')
        req = urllib.request.Request(url, data=data_bytes)
        req.add_header('Content-Type', 'application/json')
        
        # Faire la requête
        with urllib.request.urlopen(req) as response:
            response_data = response.read().decode('utf-8')
            print(f"\n📡 Statut: {response.status}")
            print(f"📦 Réponse: {response_data}")
            
            if response.status == 200:
                print("✅ Connexion réussie!")
            else:
                print("❌ Échec de connexion")
                
    except urllib.error.HTTPError as e:
        print(f"❌ Erreur HTTP: {e.code}")
        print(f"Réponse: {e.read().decode('utf-8')}")
    except Exception as e:
        print(f"❌ Erreur: {e}")

if __name__ == "__main__":
    test_login() 