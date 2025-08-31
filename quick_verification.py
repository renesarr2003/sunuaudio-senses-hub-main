#!/usr/bin/env python3
"""
Script de vérification rapide pour l'enregistrement automatique frontend -> backend
"""

import requests
import json
from datetime import datetime

def quick_test():
    """Test rapide de l'enregistrement automatique"""
    print("🚀 Test rapide d'enregistrement automatique")
    print("="*50)
    
    # Configuration
    API_BASE_URL = "http://localhost:8000/api"
    
    # Données de test
    test_user = {
        "email": f"quick_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Quick Test User",
        "phone": "+221 77 123 45 67",
        "role": "user"
    }
    
    try:
        # Test 1: Inscription
        print(f"📝 Test d'inscription: {test_user['email']}")
        response = requests.post(
            f"{API_BASE_URL}/users/register/",
            json=test_user,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 201:
            data = response.json()
            user_id = data['user']['id']
            print(f"✅ Inscription réussie! ID: {user_id}")
            
            # Test 2: Vérification en base
            print("🗄️ Vérification en base de données...")
            check_response = requests.get(
                f"{API_BASE_URL}/users/{user_id}/",
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if check_response.status_code == 200:
                print("✅ Utilisateur trouvé en base!")
                
                # Test 3: Connexion
                print("🔐 Test de connexion...")
                login_response = requests.post(
                    f"{API_BASE_URL}/token/",
                    json={"email": test_user['email'], "password": test_user['password']},
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
                
                if login_response.status_code == 200:
                    print("✅ Connexion réussie!")
                    print("\n🎉 TOUS LES TESTS RÉUSSIS!")
                    print("✅ L'enregistrement automatique fonctionne parfaitement!")
                    return True
                else:
                    print(f"❌ Échec de connexion: {login_response.status_code}")
                    return False
            else:
                print(f"❌ Utilisateur non trouvé en base: {check_response.status_code}")
                return False
        else:
            print(f"❌ Échec d'inscription: {response.status_code}")
            print(f"   Réponse: {response.text}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au backend")
        print("💡 Vérifiez que le serveur Django est démarré sur http://localhost:8000")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

if __name__ == "__main__":
    success = quick_test()
    if success:
        print("\n✅ Le système d'enregistrement automatique fonctionne!")
    else:
        print("\n❌ Le système d'enregistrement automatique a des problèmes!") 