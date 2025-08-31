#!/usr/bin/env python3
"""
Script de test pour vérifier la connexion d'utilisateur
"""

import requests
import json

def test_login():
    """Test de connexion d'un utilisateur"""
    
    # URL de l'API
    base_url = "http://localhost:8000/api"
    login_url = f"{base_url}/token/"
    
    # Données de test (utiliser un utilisateur existant)
    test_credentials = {
        "email": "Stagekanate@gmail.com",
        "password": "sarr2003"
    }
    
    print("🔐 Test de connexion d'utilisateur")
    print(f"URL: {login_url}")
    print(f"Données: {json.dumps(test_credentials, indent=2)}")
    
    try:
        # Faire la requête POST
        response = requests.post(
            login_url,
            json=test_credentials,
            headers={
                'Content-Type': 'application/json',
            },
            timeout=10
        )
        
        print(f"\n📡 Statut de la réponse: {response.status_code}")
        print(f"Headers: {dict(response.headers)}")
        
        # Afficher la réponse
        try:
            response_data = response.json()
            print(f"📦 Données de réponse: {json.dumps(response_data, indent=2)}")
        except json.JSONDecodeError:
            print(f"📄 Réponse texte: {response.text}")
        
        # Analyser le résultat
        if response.status_code == 200:
            print("✅ Connexion réussie!")
            if 'access' in response_data:
                print("🔑 Token d'accès reçu")
            if 'user' in response_data:
                print(f"👤 Utilisateur connecté: {response_data['user'].get('email')}")
        elif response.status_code == 401:
            print("❌ Échec de connexion - Email ou mot de passe incorrect")
        elif response.status_code == 400:
            print("❌ Erreur de validation des données")
            if 'error' in response_data:
                print(f"Erreur: {response_data['error']}")
        else:
            print(f"❌ Erreur inattendue: {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au serveur")
        print("Vérifiez que le serveur Django est démarré sur http://localhost:8000")
    except Exception as e:
        print(f"❌ Erreur lors du test: {e}")

def test_user_exists():
    """Vérifier si l'utilisateur existe dans la base de données"""
    
    # URL pour vérifier les utilisateurs (admin seulement)
    base_url = "http://localhost:8000/api"
    users_url = f"{base_url}/user-list/"
    
    print("\n👥 Vérification des utilisateurs existants")
    print(f"URL: {users_url}")
    
    try:
        response = requests.get(
            users_url,
            headers={'Content-Type': 'application/json'},
            timeout=10
        )
        
        print(f"📡 Statut: {response.status_code}")
        
        if response.status_code == 200:
            users = response.json()
            print(f"📊 Nombre d'utilisateurs: {len(users.get('results', users))}")
            for user in users.get('results', users):
                print(f"  - {user.get('email')} (ID: {user.get('id')})")
        elif response.status_code == 403:
            print("❌ Accès refusé - Seuls les admins peuvent voir la liste")
        else:
            print(f"❌ Erreur: {response.text}")
            
    except Exception as e:
        print(f"❌ Erreur lors de la vérification: {e}")

if __name__ == "__main__":
    print("🚀 Test de l'API de connexion")
    print("=" * 50)
    
    # Test de connexion
    test_login()
    
    # Vérifier les utilisateurs existants
    test_user_exists()
    
    print("\n✅ Tests terminés") 