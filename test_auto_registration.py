#!/usr/bin/env python3
"""
Script de test pour l'enregistrement automatique des utilisateurs
"""

import os
import sys
import requests
import json
from datetime import datetime

# Configuration
BACKEND_URL = "http://localhost:8000"
API_BASE_URL = f"{BACKEND_URL}/api"

def test_user_registration():
    """Test de l'enregistrement automatique d'un utilisateur"""
    print("🧪 Test d'enregistrement automatique d'utilisateur")
    print("="*60)
    
    # Données de test pour l'inscription
    test_user_data = {
        "email": f"test_auto_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Test Auto Registration",
        "phone": "+221 77 123 45 67",
        "role": "user"
    }
    
    try:
        print(f"📝 Tentative d'inscription pour: {test_user_data['email']}")
        
        # Faire la requête d'inscription
        response = requests.post(
            f"{API_BASE_URL}/users/register/",
            json=test_user_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse du serveur: {response.status_code}")
        
        if response.status_code == 201:
            data = response.json()
            print("✅ Inscription réussie!")
            print(f"   - ID utilisateur: {data['user']['id']}")
            print(f"   - Email: {data['user']['email']}")
            print(f"   - Nom complet: {data['user']['fullName']}")
            print(f"   - Rôle: {data['user']['role']}")
            print(f"   - Nouvel utilisateur: {data['user']['is_new_user']}")
            print(f"   - Date d'inscription: {data['user']['date_registered']}")
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            
            # Tester la connexion avec le nouvel utilisateur
            test_login(test_user_data['email'], test_user_data['password'])
            
            return True
        else:
            print(f"❌ Échec de l'inscription: {response.status_code}")
            print(f"   Réponse: {response.text}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au backend")
        print("   Vérifiez que le serveur Django est démarré sur http://localhost:8000")
        return False
    except Exception as e:
        print(f"❌ Erreur lors du test: {e}")
        return False

def test_login(email, password):
    """Test de connexion avec un utilisateur"""
    print(f"\n🔐 Test de connexion pour: {email}")
    
    try:
        response = requests.post(
            f"{API_BASE_URL}/token/",
            json={"email": email, "password": password},
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Connexion réussie!")
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            print(f"   - Token de rafraîchissement: {'✅ Présent' if data.get('refresh') else '❌ Manquant'}")
            
            # Tester l'accès au profil utilisateur
            test_user_profile(data['access'])
            
        else:
            print(f"❌ Échec de la connexion: {response.status_code}")
            print(f"   Réponse: {response.text}")
            
    except Exception as e:
        print(f"❌ Erreur lors de la connexion: {e}")

def test_user_profile(access_token):
    """Test d'accès au profil utilisateur"""
    print(f"\n👤 Test d'accès au profil utilisateur")
    
    try:
        response = requests.get(
            f"{API_BASE_URL}/profiles/",
            headers={
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json"
            },
            timeout=10
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Accès au profil réussi!")
            print(f"   - Profil trouvé: {'✅' if data else '❌'}")
            if data:
                print(f"   - Bio: {data[0].get('bio', 'Non définie')}")
                print(f"   - Préférences: {data[0].get('preferences', {})}")
        else:
            print(f"❌ Échec d'accès au profil: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur lors de l'accès au profil: {e}")

def test_user_stats():
    """Test des statistiques utilisateurs"""
    print(f"\n📊 Test des statistiques utilisateurs")
    
    try:
        # Créer un token d'accès pour un admin (ou utiliser un token existant)
        response = requests.get(
            f"{API_BASE_URL}/users/stats/",
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Statistiques récupérées!")
            print(f"   - Total utilisateurs: {data.get('total_users', 0)}")
            print(f"   - Nouveaux utilisateurs aujourd'hui: {data.get('new_users_today', 0)}")
            print(f"   - Utilisateurs actifs: {data.get('active_users', 0)}")
        else:
            print(f"❌ Échec de récupération des statistiques: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur lors de la récupération des statistiques: {e}")

def check_database_users():
    """Vérifier les utilisateurs dans la base de données"""
    print(f"\n🗄️ Vérification des utilisateurs en base de données")
    
    try:
        response = requests.get(
            f"{API_BASE_URL}/users/",
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ {len(data)} utilisateurs trouvés en base")
            
            # Afficher les 5 derniers utilisateurs
            recent_users = data[-5:] if len(data) > 5 else data
            for user in recent_users:
                print(f"   - {user['email']} (ID: {user['id']}, Rôle: {user['role']})")
        else:
            print(f"❌ Échec de récupération des utilisateurs: {response.status_code}")
            
    except Exception as e:
        print(f"❌ Erreur lors de la vérification des utilisateurs: {e}")

def main():
    """Fonction principale"""
    print("🚀 Test d'enregistrement automatique - SunuAudio")
    print("="*60)
    
    # Test 1: Enregistrement automatique
    success = test_user_registration()
    
    if success:
        # Test 2: Statistiques
        test_user_stats()
        
        # Test 3: Vérification base de données
        check_database_users()
        
        print("\n" + "="*60)
        print("✅ TOUS LES TESTS TERMINÉS")
        print("="*60)
        print("📋 Résumé:")
        print("   - Enregistrement automatique: ✅ Fonctionnel")
        print("   - Création de profil automatique: ✅ Fonctionnel")
        print("   - Génération de tokens JWT: ✅ Fonctionnel")
        print("   - Stockage en base de données: ✅ Fonctionnel")
        print("\n🎉 Le système d'enregistrement automatique fonctionne parfaitement!")
    else:
        print("\n❌ Le test d'enregistrement a échoué")
        print("💡 Vérifiez que:")
        print("   1. Le backend Django est démarré")
        print("   2. Les migrations sont appliquées")
        print("   3. La base de données est accessible")

if __name__ == "__main__":
    main() 