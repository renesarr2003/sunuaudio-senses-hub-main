#!/usr/bin/env python3
"""
Script de test pour vérifier le flux d'authentification complet
"""

import urllib.request
import urllib.parse
import json
import time

def test_register():
    """Test d'inscription"""
    
    url = "http://localhost:8000/api/users/register/"
    
    # Données de test pour l'inscription
    data = {
        "email": "test2@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Test User 2",
        "phone": "123456789",
        "role": "user"
    }
    
    print("📝 Test d'inscription")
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
            
            if response.status == 201:
                print("✅ Inscription réussie!")
                return json.loads(response_data)
            else:
                print("❌ Échec d'inscription")
                return None
                
    except urllib.error.HTTPError as e:
        print(f"❌ Erreur HTTP: {e.code}")
        print(f"Réponse: {e.read().decode('utf-8')}")
        return None
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return None

def test_login(email, password):
    """Test de connexion"""
    
    url = "http://localhost:8000/api/auth/login/"
    
    # Données de test pour la connexion
    data = {
        "username": email,
        "password": password
    }
    
    print(f"\n🔐 Test de connexion pour: {email}")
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
                return json.loads(response_data)
            else:
                print("❌ Échec de connexion")
                return None
                
    except urllib.error.HTTPError as e:
        print(f"❌ Erreur HTTP: {e.code}")
        print(f"Réponse: {e.read().decode('utf-8')}")
        return None
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return None

def test_logout(access_token, refresh_token):
    """Test de déconnexion"""
    
    url = "http://localhost:8000/api/token/logout/"
    
    # Données de test pour la déconnexion
    data = {
        "refresh": refresh_token
    }
    
    print(f"\n🚪 Test de déconnexion")
    print(f"URL: {url}")
    
    try:
        # Préparer la requête
        data_bytes = json.dumps(data).encode('utf-8')
        req = urllib.request.Request(url, data=data_bytes)
        req.add_header('Content-Type', 'application/json')
        req.add_header('Authorization', f'Bearer {access_token}')
        
        # Faire la requête
        with urllib.request.urlopen(req) as response:
            response_data = response.read().decode('utf-8')
            print(f"\n📡 Statut: {response.status}")
            print(f"📦 Réponse: {response_data}")
            
            if response.status == 200:
                print("✅ Déconnexion réussie!")
                return True
            else:
                print("❌ Échec de déconnexion")
                return False
                
    except urllib.error.HTTPError as e:
        print(f"❌ Erreur HTTP: {e.code}")
        print(f"Réponse: {e.read().decode('utf-8')}")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def main():
    """Test complet du flux d'authentification"""
    
    print("🚀 Test complet du flux d'authentification")
    print("=" * 50)
    
    # Test 1: Inscription
    register_result = test_register()
    
    if register_result:
        email = register_result['user']['email']
        password = "testpassword123"
        
        # Test 2: Connexion
        login_result = test_login(email, password)
        
        if login_result:
            access_token = login_result['access']
            refresh_token = login_result['refresh']
            
            # Test 3: Déconnexion
            test_logout(access_token, refresh_token)
    
    print("\n✅ Tests terminés")

if __name__ == "__main__":
    main() 