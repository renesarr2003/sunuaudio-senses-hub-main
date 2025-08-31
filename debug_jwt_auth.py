#!/usr/bin/env python
import requests
import json
import time

def debug_jwt_auth():
    """Debug du problème d'authentification JWT"""
    print("🔍 Debug de l'authentification JWT...")
    
    # Test 1: Vérifier que le serveur répond
    try:
        response = requests.get("http://localhost:8000/api/")
        print(f"✅ Serveur accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Serveur non accessible - démarrer avec: python manage.py runserver 8000")
        return False
    
    # Test 2: Vérifier l'endpoint token
    try:
        response = requests.get("http://localhost:8000/api/auth/login/")
        print(f"✅ Endpoint auth/login accessible: {response.status_code}")
    except Exception as e:
        print(f"❌ Erreur endpoint auth/login: {e}")
    
    # Test 3: Créer un utilisateur de test
    user_data = {
        "email": f"test.jwt.{int(time.time())}@example.com",
        "username": f"test_jwt_{int(time.time())}",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "fullName": "Test User",
        "phone": "+221701234567"
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/users/register/",
            headers={"Content-Type": "application/json"},
            json=user_data
        )
        
        print(f"📊 Test inscription - Status: {response.status_code}")
        if response.status_code == 201:
            print("✅ Utilisateur créé avec succès!")
        else:
            print(f"📄 Réponse: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Erreur inscription: {e}")
        return False
    
    # Test 4: Se connecter
    login_data = {
        "email": user_data["email"],
        "password": user_data["password"]
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/auth/login/",
            headers={"Content-Type": "application/json"},
            json=login_data
        )
        
        print(f"📊 Test connexion - Status: {response.status_code}")
        print(f"📄 Réponse: {response.text}")
        
        if response.status_code == 200:
            token_data = response.json()
            access_token = token_data.get('access')
            refresh_token = token_data.get('refresh')
            
            print("✅ Connexion réussie!")
            print(f"🔑 Access token: {access_token[:20]}...")
            print(f"🔄 Refresh token: {refresh_token[:20]}...")
            
            # Test 5: Utiliser le token
            headers = {
                "Authorization": f"Bearer {access_token}"
            }
            
            # Test avec un endpoint protégé
            test_response = requests.get(
                "http://localhost:8000/api/users/me/",
                headers=headers
            )
            
            print(f"📊 Test endpoint protégé - Status: {test_response.status_code}")
            if test_response.status_code == 200:
                print("✅ Token fonctionne correctement!")
                user_info = test_response.json()
                print(f"👤 Utilisateur: {user_info.get('email')}")
            else:
                print(f"❌ Erreur endpoint protégé: {test_response.text}")
                
        else:
            print("❌ Échec de la connexion")
            return False
            
    except Exception as e:
        print(f"❌ Erreur connexion: {e}")
        return False
    
    print("\n🎯 Résumé:")
    print("1. Le serveur backend doit être démarré: python manage.py runserver 8000")
    print("2. L'endpoint /api/auth/login/ doit être accessible")
    print("3. Les tokens JWT doivent être générés correctement")
    print("4. Les headers Authorization doivent être bien formatés")
    
    return True

if __name__ == "__main__":
    success = debug_jwt_auth()
    if success:
        print("\n✅ Debug JWT terminé avec succès!")
    else:
        print("\n❌ Problèmes détectés dans l'authentification JWT")
