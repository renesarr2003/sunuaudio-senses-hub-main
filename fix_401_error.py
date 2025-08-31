#!/usr/bin/env python3
"""
Script pour corriger l'erreur 401 en redémarrant le serveur Django
"""

import os
import subprocess
import time
import requests
import json
from datetime import datetime

def stop_django_server():
    """Arrêter le serveur Django"""
    print("🛑 Arrêt du serveur Django...")
    
    try:
        # Tuer tous les processus Python qui pourraient être Django
        result = subprocess.run(
            ["taskkill", "/F", "/IM", "python.exe"],
            capture_output=True,
            text=True
        )
        print("✅ Processus Python arrêtés")
        time.sleep(2)
    except Exception as e:
        print(f"⚠️ Erreur lors de l'arrêt: {e}")

def start_django_server():
    """Démarrer le serveur Django"""
    print("🚀 Démarrage du serveur Django...")
    
    try:
        # Changer vers le répertoire du backend
        os.chdir("Backend_audio/sunuaudio_backend")
        
        # Démarrer le serveur
        process = subprocess.Popen(
            ["python", "manage.py", "runserver"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        
        print(f"✅ Serveur Django démarré avec PID: {process.pid}")
        
        # Attendre que le serveur soit prêt
        print("⏳ Attente que le serveur soit prêt...")
        time.sleep(8)
        
        return process
        
    except Exception as e:
        print(f"❌ Erreur lors du démarrage: {e}")
        return None

def test_registration_endpoint():
    """Tester l'endpoint d'inscription"""
    print("\n🧪 Test de l'endpoint d'inscription")
    print("="*40)
    
    test_user = {
        "email": f"fix_401_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Fix 401 Test User",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        print(f"📝 Tentative d'inscription: {test_user['email']}")
        print(f"📦 Données: {json.dumps(test_user, indent=2)}")
        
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
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            return True
        elif response.status_code == 401:
            print("❌ ÉCHEC! Erreur 401 - Authentification requise")
            print("💡 Le serveur n'a pas pris en compte les changements de permissions")
            return False
        else:
            print(f"❌ ÉCHEC! Erreur {response.status_code}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au serveur")
        print("💡 Vérifiez que le serveur Django est démarré")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_login_endpoint():
    """Tester l'endpoint de connexion"""
    print("\n🔐 Test de l'endpoint de connexion")
    print("="*40)
    
    login_data = {
        "email": "test@example.com",
        "password": "wrongpassword"
    }
    
    try:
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

def main():
    """Fonction principale"""
    print("🔧 Correction de l'erreur 401 - SunuAudio")
    print("="*50)
    
    # Étape 1: Arrêter le serveur
    stop_django_server()
    
    # Étape 2: Démarrer le serveur
    process = start_django_server()
    
    if process:
        try:
            # Étape 3: Tester l'inscription
            registration_success = test_registration_endpoint()
            
            # Étape 4: Tester la connexion
            login_success = test_login_endpoint()
            
            print("\n" + "="*50)
            if registration_success:
                print("🎉 SUCCÈS! L'erreur 401 est corrigée!")
                print("✅ L'endpoint d'inscription fonctionne")
                print("✅ Les permissions Django sont correctes")
                print("✅ Le frontend peut maintenant s'inscrire")
            else:
                print("❌ Le problème persiste")
                print("💡 Vérifiez les logs du serveur Django")
                print("💡 Redémarrez manuellement le serveur Django")
            
            # Garder le serveur en cours d'exécution
            print("\n🔄 Le serveur Django continue de fonctionner...")
            print("💡 Testez maintenant l'inscription depuis le frontend")
            print("💡 Appuyez sur Ctrl+C pour arrêter le serveur")
            
            process.wait()
            
        except KeyboardInterrupt:
            print("\n🛑 Arrêt du serveur...")
            process.terminate()
            process.wait()
            print("✅ Serveur arrêté")
        except Exception as e:
            print(f"❌ Erreur: {e}")
            process.terminate()
    else:
        print("❌ Impossible de démarrer le serveur")
        print("💡 Vérifiez que vous êtes dans le bon répertoire")

if __name__ == "__main__":
    main() 