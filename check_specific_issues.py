#!/usr/bin/env python3
"""
Vérification des problèmes spécifiques identifiés dans le projet
"""

import requests
import json
from datetime import datetime

def check_401_error():
    """Vérifier spécifiquement l'erreur 401"""
    print("🔍 Vérification de l'erreur 401")
    print("="*40)
    
    issues = []
    
    # Test de l'endpoint d'inscription
    test_data = {
        "email": f"test_401_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "test123",
        "password_confirm": "test123",
        "fullName": "Test 401 User"
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/users/register/",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse inscription: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
        if response.status_code == 401:
            print("❌ PROBLÈME CONFIRMÉ: Erreur 401 sur l'inscription")
            issues.append("Endpoint d'inscription retourne 401 - Authentification requise")
        elif response.status_code == 201:
            print("✅ PROBLÈME RÉSOLU: Inscription fonctionne")
        else:
            print(f"⚠️ Réponse inattendue: {response.status_code}")
            issues.append(f"Endpoint d'inscription retourne {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur lors du test: {e}")
        issues.append(f"Erreur de connexion: {e}")
    
    return issues

def check_frontend_backend_communication():
    """Vérifier la communication frontend-backend"""
    print("\n🌐 Vérification de la communication frontend-backend")
    print("="*50)
    
    issues = []
    
    # Simuler les appels du frontend
    frontend_calls = [
        {
            "name": "Inscription (comme dans AuthPage.tsx)",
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
            "name": "Connexion (comme dans AuthPage.tsx)",
            "url": "http://localhost:8000/api/token/",
            "method": "POST",
            "data": {
                "email": "test@example.com",
                "password": "wrongpassword"
            }
        },
        {
            "name": "Déconnexion (comme dans authService.ts)",
            "url": "http://localhost:8000/api/token/logout/",
            "method": "POST",
            "data": {},
            "headers": {"Authorization": "Bearer invalid_token"}
        }
    ]
    
    for call in frontend_calls:
        try:
            print(f"\n📞 Test: {call['name']}")
            print(f"🌐 URL: {call['url']}")
            print(f"📦 Données: {json.dumps(call['data'], indent=2)}")
            
            headers = {"Content-Type": "application/json"}
            if "headers" in call:
                headers.update(call["headers"])
            
            response = requests.request(
                call['method'],
                call['url'],
                json=call['data'],
                headers=headers,
                timeout=10
            )
            
            print(f"📡 Réponse: {response.status_code}")
            print(f"📄 Contenu: {response.text[:200]}...")
            
            if response.status_code in [200, 201]:
                print(f"✅ {call['name']} réussi!")
            elif response.status_code == 401 and "Déconnexion" in call['name']:
                print(f"✅ {call['name']} - Normal avec token invalide")
            else:
                print(f"❌ {call['name']} échoué!")
                issues.append(f"Échec {call['name']}: {response.status_code}")
                
        except Exception as e:
            print(f"❌ Erreur lors du test {call['name']}: {e}")
            issues.append(f"Erreur {call['name']}: {e}")
    
    return issues

def check_database_connection():
    """Vérifier la connexion à la base de données"""
    print("\n🗄️ Vérification de la base de données")
    print("="*40)
    
    issues = []
    
    # Tester la création d'utilisateur
    test_user = {
        "email": f"db_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Database Test User",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        # Créer un utilisateur
        response = requests.post(
            "http://localhost:8000/api/users/register/",
            json=test_user,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 201:
            print("✅ Utilisateur créé avec succès")
            data = response.json()
            user_id = data['user']['id']
            
            # Vérifier que l'utilisateur existe en base
            check_response = requests.get(
                f"http://localhost:8000/api/users/{user_id}/",
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if check_response.status_code == 200:
                print("✅ Utilisateur trouvé en base de données")
            else:
                print(f"❌ Utilisateur non trouvé en base: {check_response.status_code}")
                issues.append("Utilisateur créé mais non trouvé en base")
        else:
            print(f"❌ Échec création utilisateur: {response.status_code}")
            issues.append(f"Échec création utilisateur: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur base de données: {e}")
        issues.append(f"Erreur base de données: {e}")
    
    return issues

def check_permissions():
    """Vérifier les permissions Django"""
    print("\n🔐 Vérification des permissions Django")
    print("="*40)
    
    issues = []
    
    # Tester les endpoints avec et sans authentification
    endpoints = [
        {
            "name": "Inscription (devrait être public)",
            "url": "http://localhost:8000/api/users/register/",
            "method": "POST",
            "data": {
                "email": f"perm_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
                "password": "test123",
                "password_confirm": "test123",
                "fullName": "Permission Test"
            },
            "should_be_public": True
        },
        {
            "name": "Connexion (devrait être public)",
            "url": "http://localhost:8000/api/token/",
            "method": "POST",
            "data": {
                "email": "test@example.com",
                "password": "wrongpassword"
            },
            "should_be_public": True
        },
        {
            "name": "Profils (devrait être privé)",
            "url": "http://localhost:8000/api/profiles/",
            "method": "GET",
            "data": {},
            "should_be_public": False
        }
    ]
    
    for endpoint in endpoints:
        try:
            if endpoint['method'] == 'POST':
                response = requests.post(
                    endpoint['url'],
                    json=endpoint['data'],
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
            else:
                response = requests.get(endpoint['url'], timeout=10)
            
            print(f"📡 {endpoint['name']}: {response.status_code}")
            
            if endpoint['should_be_public']:
                if response.status_code == 401:
                    print(f"❌ {endpoint['name']} - Devrait être public mais retourne 401")
                    issues.append(f"{endpoint['name']} devrait être public mais retourne 401")
                else:
                    print(f"✅ {endpoint['name']} - Accès public correct")
            else:
                if response.status_code == 401:
                    print(f"✅ {endpoint['name']} - Accès privé correct")
                else:
                    print(f"⚠️ {endpoint['name']} - Devrait être privé mais accessible")
                    issues.append(f"{endpoint['name']} devrait être privé mais accessible")
                    
        except Exception as e:
            print(f"❌ Erreur {endpoint['name']}: {e}")
            issues.append(f"Erreur {endpoint['name']}: {e}")
    
    return issues

def check_cors_configuration():
    """Vérifier la configuration CORS"""
    print("\n🌐 Vérification de la configuration CORS")
    print("="*40)
    
    issues = []
    
    # Tester les requêtes avec différents headers
    test_headers = [
        {"Origin": "http://localhost:5173"},
        {"Origin": "http://127.0.0.1:5173"},
        {"Origin": "http://localhost:3000"}
    ]
    
    for headers in test_headers:
        try:
            response = requests.get(
                "http://localhost:8000/api/",
                headers=headers,
                timeout=10
            )
            
            cors_header = response.headers.get('Access-Control-Allow-Origin')
            if cors_header:
                print(f"✅ CORS configuré: {cors_header}")
            else:
                print(f"⚠️ Pas de header CORS trouvé")
                issues.append("Header CORS manquant")
                
        except Exception as e:
            print(f"❌ Erreur CORS: {e}")
            issues.append(f"Erreur CORS: {e}")
    
    return issues

def main():
    """Fonction principale"""
    print("🔍 Vérification des problèmes spécifiques")
    print("="*50)
    
    all_issues = []
    
    # Vérifications spécifiques
    all_issues.extend(check_401_error())
    all_issues.extend(check_frontend_backend_communication())
    all_issues.extend(check_database_connection())
    all_issues.extend(check_permissions())
    all_issues.extend(check_cors_configuration())
    
    # Rapport final
    print("\n" + "="*60)
    print("📊 RAPPORT DES PROBLÈMES SPÉCIFIQUES")
    print("="*60)
    
    if not all_issues:
        print("🎉 AUCUN PROBLÈME SPÉCIFIQUE TROUVÉ!")
        print("✅ Tous les tests passent")
    else:
        print(f"❌ {len(all_issues)} PROBLÈMES SPÉCIFIQUES IDENTIFIÉS:")
        print("-" * 40)
        
        for i, issue in enumerate(all_issues, 1):
            print(f"{i}. {issue}")
        
        print("\n🔧 SOLUTIONS PRIORITAIRES:")
        print("-" * 40)
        
        solutions = [
            "1. Redémarrer le serveur Django pour appliquer les changements de permissions",
            "2. Vérifier que settings.py a DEFAULT_PERMISSION_CLASSES = [AllowAny]",
            "3. Vérifier que RegisterView a permission_classes = [AllowAny]",
            "4. Vérifier que CustomTokenObtainPairView a permission_classes = [AllowAny]",
            "5. Appliquer les migrations: python manage.py migrate",
            "6. Vérifier la configuration CORS dans settings.py"
        ]
        
        for solution in solutions:
            print(f"   {solution}")
    
    print("\n" + "="*60)
    if all_issues:
        print("❌ PROBLÈMES DÉTECTÉS - Action requise")
    else:
        print("🎉 PROJET FONCTIONNEL")
    print("="*60)

if __name__ == "__main__":
    main() 