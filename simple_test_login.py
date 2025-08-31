import requests
import json

def test_login():
    url = "http://localhost:8000/api/token/"
    data = {
        "email": "Stagekanate@gmail.com",
        "password": "sarr2003"
    }
    
    print("Test de connexion...")
    print(f"URL: {url}")
    print(f"Données: {data}")
    
    try:
        response = requests.post(url, json=data, headers={'Content-Type': 'application/json'})
        print(f"Statut: {response.status_code}")
        print(f"Réponse: {response.text}")
        
        if response.status_code == 200:
            print("✅ Connexion réussie!")
        else:
            print("❌ Échec de connexion")
            
    except Exception as e:
        print(f"Erreur: {e}")

if __name__ == "__main__":
    test_login() 