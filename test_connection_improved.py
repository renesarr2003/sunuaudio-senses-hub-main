#!/usr/bin/env python3
"""
Script de test de connexion amélioré pour SunuAudio
Teste tous les endpoints et diagnostique les problèmes
"""

import os
import sys
import requests
import json
from pathlib import Path

# Configuration
BACKEND_URL = "http://localhost:8000"
API_BASE_URL = f"{BACKEND_URL}/api"

def test_backend_health():
    """Test de santé du backend"""
    print("🔍 Test de santé du backend...")
    try:
        response = requests.get(f"{BACKEND_URL}/admin/", timeout=5)
        if response.status_code == 200:
            print("✅ Backend accessible")
            return True
        else:
            print(f"❌ Backend accessible mais erreur {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible - vérifiez qu'il est démarré")
        return False
    except Exception as e:
        print(f"❌ Erreur de connexion: {e}")
        return False

def test_api_endpoints():
    """Test des endpoints API"""
    print("\n🔍 Test des endpoints API...")
    
    endpoints = [
        ("/", "Racine API"),
        ("/token/", "Authentification"),
        ("/users/", "Utilisateurs"),
        ("/audio/", "Audio"),
        ("/playlists/", "Playlists"),
        ("/artists/", "Artistes"),
        ("/events/", "Événements"),
        ("/analytics/", "Analytics"),
    ]
    
    results = {}
    
    for endpoint, name in endpoints:
        try:
            url = f"{API_BASE_URL}{endpoint}"
            print(f"  📡 Test {name}: {url}")
            
            response = requests.get(url, timeout=5)
            status = response.status_code
            
            if status == 200:
                print(f"    ✅ {name}: OK (200)")
                results[endpoint] = "OK"
            elif status == 401:
                print(f"    ⚠️  {name}: Nécessite authentification (401)")
                results[endpoint] = "AUTH_REQUIRED"
            elif status == 404:
                print(f"    ❌ {name}: Non trouvé (404)")
                results[endpoint] = "NOT_FOUND"
            else:
                print(f"    ❌ {name}: Erreur {status}")
                results[endpoint] = f"ERROR_{status}"
                
        except requests.exceptions.ConnectionError:
            print(f"    ❌ {name}: Connexion refusée")
            results[endpoint] = "CONNECTION_ERROR"
        except Exception as e:
            print(f"    ❌ {name}: Erreur {e}")
            results[endpoint] = "ERROR"
    
    return results

def test_auth_endpoint():
    """Test spécifique de l'endpoint d'authentification"""
    print("\n🔍 Test spécifique de l'authentification...")
    
    # Test avec des données invalides
    auth_data = {
        "email": "test@example.com",
        "password": "wrongpassword"
    }
    
    try:
        response = requests.post(
            f"{API_BASE_URL}/token/",
            json=auth_data,
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        print(f"📡 Réponse auth: {response.status_code}")
        
        if response.status_code == 401:
            print("✅ Endpoint d'authentification fonctionne correctement")
            return True
        elif response.status_code == 400:
            print("✅ Endpoint d'authentification accessible")
            return True
        else:
            print(f"❌ Endpoint d'authentification: erreur {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur lors du test d'authentification: {e}")
        return False

def test_registration_endpoint():
    """Test de l'endpoint d'inscription"""
    print("\n🔍 Test de l'endpoint d'inscription...")
    
    # Test avec des données valides
    reg_data = {
        "email": "test_connection@example.com",
        "password": "testpassword123",
        "fullName": "Test Connection",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        response = requests.post(
            f"{API_BASE_URL}/users/register/",
            json=reg_data,
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        print(f"📡 Réponse registration: {response.status_code}")
        
        if response.status_code == 201:
            print("✅ Endpoint d'inscription fonctionne")
            return True
        elif response.status_code == 400:
            print("✅ Endpoint d'inscription accessible (validation échouée)")
            return True
        else:
            print(f"❌ Endpoint d'inscription: erreur {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur lors du test d'inscription: {e}")
        return False

def check_cors_configuration():
    """Vérification de la configuration CORS"""
    print("\n🔍 Vérification de la configuration CORS...")
    
    try:
        # Test avec une requête OPTIONS (preflight)
        response = requests.options(
            f"{API_BASE_URL}/token/",
            headers={
                "Origin": "http://localhost:8080",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "Content-Type"
            },
            timeout=5
        )
        
        print(f"📡 Réponse CORS: {response.status_code}")
        
        cors_headers = response.headers.get("Access-Control-Allow-Origin")
        if cors_headers:
            print(f"✅ CORS configuré: {cors_headers}")
            return True
        else:
            print("⚠️  CORS non configuré ou problème")
            return False
            
    except Exception as e:
        print(f"❌ Erreur lors du test CORS: {e}")
        return False

def generate_report(results, auth_ok, reg_ok, cors_ok):
    """Génère un rapport de diagnostic"""
    print("\n" + "="*60)
    print("📊 RAPPORT DE DIAGNOSTIC")
    print("="*60)
    
    # Résumé général
    working_endpoints = sum(1 for result in results.values() if result in ["OK", "AUTH_REQUIRED"])
    total_endpoints = len(results)
    
    print(f"📈 Endpoints fonctionnels: {working_endpoints}/{total_endpoints}")
    print(f"🔐 Authentification: {'✅' if auth_ok else '❌'}")
    print(f"📝 Inscription: {'✅' if reg_ok else '❌'}")
    print(f"🌐 CORS: {'✅' if cors_ok else '❌'}")
    
    # Recommandations
    print("\n💡 RECOMMANDATIONS:")
    
    if working_endpoints == 0:
        print("  - Le backend Django n'est pas accessible")
        print("  - Vérifiez que le serveur est démarré sur http://localhost:8000")
        print("  - Vérifiez les logs Django pour les erreurs")
    
    if not auth_ok:
        print("  - Problème avec l'endpoint d'authentification")
        print("  - Vérifiez la configuration JWT dans settings.py")
    
    if not reg_ok:
        print("  - Problème avec l'endpoint d'inscription")
        print("  - Vérifiez les URLs dans urls.py")
    
    if not cors_ok:
        print("  - Problème avec la configuration CORS")
        print("  - Vérifiez CORS_ALLOWED_ORIGINS dans settings.py")
    
    # Détails des endpoints
    print("\n📋 DÉTAILS DES ENDPOINTS:")
    for endpoint, result in results.items():
        status_icon = "✅" if result in ["OK", "AUTH_REQUIRED"] else "❌"
        print(f"  {status_icon} {endpoint}: {result}")

def main():
    """Fonction principale"""
    print("🚀 Test de connexion SunuAudio - Diagnostic complet")
    print("="*60)
    
    # Tests
    backend_ok = test_backend_health()
    
    if backend_ok:
        results = test_api_endpoints()
        auth_ok = test_auth_endpoint()
        reg_ok = test_registration_endpoint()
        cors_ok = check_cors_configuration()
        
        generate_report(results, auth_ok, reg_ok, cors_ok)
    else:
        print("\n❌ Impossible de continuer les tests - backend non accessible")
        print("💡 Solutions:")
        print("  1. Démarrez le backend: python start_backend.py")
        print("  2. Vérifiez le port 8000")
        print("  3. Vérifiez les logs Django")

if __name__ == "__main__":
    main() 