#!/usr/bin/env python3
"""
Script de vérification complète : connexion backend-frontend et création de compte
"""

import requests
import json
import time
from datetime import datetime

def check_backend_server():
    """Vérifier si le serveur Django fonctionne"""
    print("🐍 Vérification du serveur Django")
    print("="*40)
    
    try:
        # Test de base
        response = requests.get("http://localhost:8000/", timeout=5)
        print(f"✅ Serveur Django accessible: {response.status_code}")
        
        # Test admin
        response = requests.get("http://localhost:8000/admin/", timeout=5)
        print(f"✅ Admin accessible: {response.status_code}")
        
        # Test API racine
        response = requests.get("http://localhost:8000/api/", timeout=5)
        print(f"✅ API racine accessible: {response.status_code}")
        
        return True
        
    except requests.exceptions.ConnectionError:
        print("❌ Serveur Django non accessible")
        print("💡 Vérifiez que le serveur Django est démarré:")
        print("   cd Backend_audio/sunuaudio_backend")
        print("   python manage.py runserver")
        return False
    except Exception as e:
        print(f"❌ Erreur serveur: {e}")
        return False

def check_registration_endpoint():
    """Vérifier l'endpoint d'inscription"""
    print("\n📝 Vérification de l'endpoint d'inscription")
    print("="*40)
    
    test_user = {
        "email": f"verify_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Verify Test User",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        print(f"📝 Tentative d'inscription: {test_user['email']}")
        print(f"📦 Données envoyées: {json.dumps(test_user, indent=2)}")
        
        response = requests.post(
            "http://localhost:8000/api/users/register/",
            json=test_user,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
        if response.status_code == 201:
            print("✅ SUCCÈS! Inscription réussie!")
            data = response.json()
            print(f"   - ID utilisateur: {data['user']['id']}")
            print(f"   - Email: {data['user']['email']}")
            print(f"   - Nom: {data['user']['fullName']}")
            print(f"   - Téléphone: {data['user'].get('phone', 'N/A')}")
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            print(f"   - Token de rafraîchissement: {'✅ Présent' if data.get('refresh') else '❌ Manquant'}")
            return True, data
        elif response.status_code == 401:
            print("❌ ÉCHEC! Erreur 401 - Authentification requise")
            print("💡 Le serveur nécessite une authentification pour l'inscription")
            return False, None
        else:
            print(f"❌ ÉCHEC! Erreur {response.status_code}")
            return False, None
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au serveur")
        return False, None
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False, None

def check_login_endpoint():
    """Vérifier l'endpoint de connexion"""
    print("\n🔐 Vérification de l'endpoint de connexion")
    print("="*40)
    
    login_data = {
        "email": "test@example.com",
        "password": "wrongpassword"
    }
    
    try:
        print(f"🔐 Tentative de connexion: {login_data['email']}")
        
        response = requests.post(
            "http://localhost:8000/api/token/",
            json=login_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
        if response.status_code == 401:
            print("✅ Normal - Connexion échouée avec mauvais mot de passe")
            return True
        else:
            print(f"⚠️ Réponse inattendue: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_login_with_created_user(user_data):
    """Tester la connexion avec l'utilisateur créé"""
    print("\n🔐 Test de connexion avec l'utilisateur créé")
    print("="*40)
    
    login_data = {
        "email": user_data['email'],
        "password": "testpassword123"
    }
    
    try:
        print(f"🔐 Tentative de connexion: {login_data['email']}")
        
        response = requests.post(
            "http://localhost:8000/api/token/",
            json=login_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        
        if response.status_code == 200:
            print("✅ SUCCÈS! Connexion réussie!")
            data = response.json()
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            print(f"   - Token de rafraîchissement: {'✅ Présent' if data.get('refresh') else '❌ Manquant'}")
            print(f"   - Utilisateur: {data.get('user', {}).get('email')}")
            return True, data
        else:
            print(f"❌ ÉCHEC! Erreur {response.status_code}")
            print(f"📄 Contenu: {response.text}")
            return False, None
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False, None

def check_user_profile_access(access_token):
    """Vérifier l'accès au profil utilisateur"""
    print("\n👤 Vérification de l'accès au profil utilisateur")
    print("="*40)
    
    try:
        response = requests.get(
            "http://localhost:8000/api/profiles/",
            headers={
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json"
            },
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        
        if response.status_code == 200:
            print("✅ SUCCÈS! Accès au profil réussi!")
            data = response.json()
            print(f"   - Profil trouvé: {'✅' if data else '❌'}")
            if data:
                print(f"   - Bio: {data[0].get('bio', 'Non définie')}")
                print(f"   - Préférences: {data[0].get('preferences', {})}")
            return True
        else:
            print(f"❌ ÉCHEC! Erreur {response.status_code}")
            print(f"📄 Contenu: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def check_frontend_backend_communication():
    """Vérifier la communication frontend-backend"""
    print("\n🌐 Vérification de la communication frontend-backend")
    print("="*40)
    
    # Simuler les appels du frontend
    frontend_calls = [
        {
            "name": "Inscription",
            "url": "http://localhost:8000/api/users/register/",
            "method": "POST",
            "data": {
                "email": f"frontend_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
                "password": "testpassword123",
                "password_confirm": "testpassword123",
                "fullName": "Frontend Test User",
                "phone": "+221 77 123 45 67"
            }
        },
        {
            "name": "Connexion",
            "url": "http://localhost:8000/api/token/",
            "method": "POST",
            "data": {
                "email": "test@example.com",
                "password": "wrongpassword"
            }
        }
    ]
    
    for call in frontend_calls:
        try:
            print(f"\n📞 Test: {call['name']}")
            print(f"🌐 URL: {call['url']}")
            print(f"📦 Données: {json.dumps(call['data'], indent=2)}")
            
            response = requests.request(
                call['method'],
                call['url'],
                json=call['data'],
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            print(f"📡 Réponse: {response.status_code}")
            print(f"📄 Contenu: {response.text[:200]}...")
            
            if response.status_code in [200, 201]:
                print(f"✅ {call['name']} réussi!")
            else:
                print(f"❌ {call['name']} échoué!")
                
        except Exception as e:
            print(f"❌ Erreur lors du test {call['name']}: {e}")

def main():
    """Fonction principale"""
    print("🔍 Vérification complète : Connexion et Création de compte")
    print("="*60)
    
    # Test 1: Vérifier le serveur Django
    backend_ok = check_backend_server()
    
    if not backend_ok:
        print("\n❌ Le serveur Django n'est pas accessible")
        print("💡 Redémarrez le serveur Django avant de continuer")
        return
    
    # Test 2: Vérifier l'endpoint d'inscription
    registration_ok, user_data = check_registration_endpoint()
    
    # Test 3: Vérifier l'endpoint de connexion
    login_ok = check_login_endpoint()
    
    # Test 4: Tester la connexion avec l'utilisateur créé
    if registration_ok and user_data:
        login_with_user_ok, login_data = test_login_with_created_user(user_data)
        
        # Test 5: Vérifier l'accès au profil
        if login_with_user_ok and login_data:
            profile_ok = check_user_profile_access(login_data['access'])
        else:
            profile_ok = False
    else:
        login_with_user_ok = False
        profile_ok = False
    
    # Test 6: Vérifier la communication frontend-backend
    check_frontend_backend_communication()
    
    # Résumé
    print("\n" + "="*60)
    print("📊 RÉSUMÉ DES TESTS")
    print("="*60)
    
    tests = [
        ("Serveur Django", backend_ok),
        ("Endpoint d'inscription", registration_ok),
        ("Endpoint de connexion", login_ok),
        ("Connexion avec utilisateur créé", login_with_user_ok),
        ("Accès au profil utilisateur", profile_ok)
    ]
    
    for test_name, result in tests:
        status = "✅ RÉUSSI" if result else "❌ ÉCHOUÉ"
        print(f"  {test_name}: {status}")
    
    print("\n🎯 CONCLUSION:")
    print("="*40)
    
    if all([backend_ok, registration_ok, login_ok, login_with_user_ok, profile_ok]):
        print("🎉 TOUS LES TESTS RÉUSSIS!")
        print("✅ La connexion backend-frontend fonctionne parfaitement")
        print("✅ La création de compte fonctionne parfaitement")
        print("✅ L'authentification fonctionne parfaitement")
        print("✅ L'accès aux profils fonctionne parfaitement")
        print("\n🚀 Le système est prêt à être utilisé!")
    else:
        print("❌ CERTAINS TESTS ONT ÉCHOUÉ")
        print("💡 Vérifiez les points suivants:")
        if not backend_ok:
            print("   - Redémarrez le serveur Django")
        if not registration_ok:
            print("   - Vérifiez les permissions dans settings.py")
        if not login_ok:
            print("   - Vérifiez la configuration JWT")
        if not login_with_user_ok:
            print("   - Vérifiez la création d'utilisateur")
        if not profile_ok:
            print("   - Vérifiez les permissions des profils")

if __name__ == "__main__":
    main() 