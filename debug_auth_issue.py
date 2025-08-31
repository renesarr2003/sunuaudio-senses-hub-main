#!/usr/bin/env python3
"""
Script de debug pour diagnostiquer le problème d'authentification
"""

import requests
import json
from datetime import datetime

def debug_auth_issue():
    """Debug du problème d'authentification"""
    print("🔍 Debug du problème d'authentification")
    print("="*50)
    
    # Configuration
    API_BASE_URL = "http://localhost:8000/api"
    
    # Test 1: Vérifier l'endpoint d'inscription
    print("\n📝 Test 1: Vérification de l'endpoint d'inscription")
    test_user = {
        "email": f"debug_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Debug Test User",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        print(f"🌐 Appel: POST {API_BASE_URL}/users/register/")
        print(f"📦 Données: {json.dumps(test_user, indent=2)}")
        
        response = requests.post(
            f"{API_BASE_URL}/users/register/",
            json=test_user,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        print(f"📄 Headers: {dict(response.headers)}")
        print(f"📄 Contenu: {response.text}")
        
        if response.status_code == 201:
            print("✅ Inscription réussie!")
            return True
        elif response.status_code == 401:
            print("❌ Erreur 401 - Authentification requise")
            print("💡 Le problème est que l'endpoint nécessite une authentification")
            return False
        else:
            print(f"❌ Erreur {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False
    
    # Test 2: Vérifier l'endpoint de token
    print("\n🔐 Test 2: Vérification de l'endpoint de token")
    try:
        response = requests.post(
            f"{API_BASE_URL}/token/",
            json={"email": "test@example.com", "password": "wrongpassword"},
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse token: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
    except Exception as e:
        print(f"❌ Erreur token: {e}")
    
    # Test 3: Vérifier les URLs disponibles
    print("\n🔗 Test 3: Vérification des URLs")
    try:
        response = requests.get(
            f"{API_BASE_URL}/",
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse racine: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
    except Exception as e:
        print(f"❌ Erreur racine: {e}")

def test_with_curl_equivalent():
    """Test équivalent à curl pour diagnostiquer"""
    print("\n🔄 Test équivalent curl")
    print("="*30)
    
    import subprocess
    import sys
    
    # Test avec curl si disponible
    try:
        test_user = {
            "email": f"curl_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
            "password": "testpassword123",
            "password_confirm": "testpassword123",
            "fullName": "Curl Test User",
            "phone": "+221 77 123 45 67"
        }
        
        curl_command = [
            "curl", "-X", "POST",
            "http://localhost:8000/api/users/register/",
            "-H", "Content-Type: application/json",
            "-d", json.dumps(test_user),
            "-v"
        ]
        
        print(f"🔄 Commande: {' '.join(curl_command)}")
        
        result = subprocess.run(curl_command, capture_output=True, text=True)
        
        print(f"📡 Status: {result.returncode}")
        print(f"📄 Sortie: {result.stdout}")
        print(f"❌ Erreur: {result.stderr}")
        
    except FileNotFoundError:
        print("❌ curl non disponible")
    except Exception as e:
        print(f"❌ Erreur curl: {e}")

def check_django_server():
    """Vérifier si le serveur Django fonctionne"""
    print("\n🐍 Test du serveur Django")
    print("="*30)
    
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
        
    except requests.exceptions.ConnectionError:
        print("❌ Serveur Django non accessible")
        print("💡 Vérifiez que le serveur Django est démarré:")
        print("   cd Backend_audio/sunuaudio_backend")
        print("   python manage.py runserver")
    except Exception as e:
        print(f"❌ Erreur serveur: {e}")

if __name__ == "__main__":
    print("🚀 Debug du problème d'authentification - SunuAudio")
    print("="*60)
    
    # Test 1: Vérifier le serveur
    check_django_server()
    
    # Test 2: Debug de l'authentification
    success = debug_auth_issue()
    
    # Test 3: Test curl
    test_with_curl_equivalent()
    
    print("\n" + "="*60)
    if success:
        print("✅ Le problème semble résolu!")
    else:
        print("❌ Le problème persiste")
        print("💡 Solutions possibles:")
        print("   1. Vérifier que le serveur Django est démarré")
        print("   2. Vérifier les permissions dans settings.py")
        print("   3. Vérifier les URLs dans urls.py")
        print("   4. Redémarrer le serveur Django") 