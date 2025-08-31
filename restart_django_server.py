#!/usr/bin/env python3
"""
Script pour redémarrer le serveur Django et tester l'endpoint d'inscription
"""

import os
import sys
import subprocess
import time
import requests
import json
from datetime import datetime

def kill_django_processes():
    """Arrêter tous les processus Django"""
    print("🛑 Arrêt des processus Django...")
    
    try:
        # Sur Windows, utiliser taskkill
        result = subprocess.run(
            ["taskkill", "/F", "/IM", "python.exe"],
            capture_output=True,
            text=True
        )
        print(f"📡 Résultat: {result.stdout}")
        if result.stderr:
            print(f"⚠️ Erreurs: {result.stderr}")
    except Exception as e:
        print(f"❌ Erreur lors de l'arrêt: {e}")

def start_django_server():
    """Démarrer le serveur Django"""
    print("🚀 Démarrage du serveur Django...")
    
    try:
        # Changer vers le répertoire du backend
        os.chdir("Backend_audio/sunuaudio_backend")
        
        # Démarrer le serveur en arrière-plan
        process = subprocess.Popen(
            ["python", "manage.py", "runserver"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        
        print(f"✅ Serveur Django démarré avec PID: {process.pid}")
        
        # Attendre que le serveur soit prêt
        print("⏳ Attente que le serveur soit prêt...")
        time.sleep(5)
        
        return process
        
    except Exception as e:
        print(f"❌ Erreur lors du démarrage: {e}")
        return None

def test_registration_endpoint():
    """Tester l'endpoint d'inscription"""
    print("\n🧪 Test de l'endpoint d'inscription")
    print("="*40)
    
    test_user = {
        "email": f"restart_test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
        "password": "testpassword123",
        "password_confirm": "testpassword123",
        "fullName": "Restart Test User",
        "phone": "+221 77 123 45 67"
    }
    
    try:
        print(f"📝 Tentative d'inscription: {test_user['email']}")
        
        response = requests.post(
            "http://localhost:8000/api/users/register/",
            json=test_user,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"📡 Réponse: {response.status_code}")
        print(f"📄 Contenu: {response.text}")
        
        if response.status_code == 201:
            print("✅ Inscription réussie!")
            data = response.json()
            print(f"   - ID utilisateur: {data['user']['id']}")
            print(f"   - Email: {data['user']['email']}")
            print(f"   - Token d'accès: {'✅ Présent' if data.get('access') else '❌ Manquant'}")
            return True
        else:
            print(f"❌ Échec de l'inscription: {response.status_code}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au serveur")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def main():
    """Fonction principale"""
    print("🔄 Redémarrage du serveur Django - SunuAudio")
    print("="*50)
    
    # Étape 1: Arrêter les processus existants
    kill_django_processes()
    time.sleep(2)
    
    # Étape 2: Démarrer le serveur
    process = start_django_server()
    
    if process:
        try:
            # Étape 3: Tester l'endpoint
            success = test_registration_endpoint()
            
            if success:
                print("\n🎉 SUCCÈS! Le serveur Django fonctionne correctement!")
                print("✅ L'endpoint d'inscription est accessible")
                print("✅ Les permissions sont correctement configurées")
            else:
                print("\n❌ Le problème persiste")
                print("💡 Vérifiez les logs du serveur pour plus de détails")
            
            # Garder le serveur en cours d'exécution
            print("\n🔄 Le serveur Django continue de fonctionner...")
            print("💡 Appuyez sur Ctrl+C pour l'arrêter")
            
            # Attendre que l'utilisateur arrête le processus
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

if __name__ == "__main__":
    main() 