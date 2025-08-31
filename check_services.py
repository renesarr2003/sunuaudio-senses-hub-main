#!/usr/bin/env python3
"""
Script de vérification des services
"""

import requests
import time
import sys

def check_backend():
    """Vérifier le backend"""
    print("🔍 Vérification du backend...")
    
    try:
        response = requests.get("http://localhost:8000/api/", timeout=5)
        if response.ok:
            print("✅ Backend accessible sur http://localhost:8000")
            return True
        else:
            print(f"❌ Backend répond mais avec un status inattendu: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible - Vérifiez qu'il est démarré")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def check_frontend():
    """Vérifier le frontend"""
    print("\n🌐 Vérification du frontend...")
    
    try:
        response = requests.get("http://localhost:3000", timeout=5)
        if response.ok:
            print("✅ Frontend accessible sur http://localhost:3000")
            return True
        else:
            print(f"❌ Frontend répond mais avec un status inattendu: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Frontend non accessible - Vérifiez qu'il est démarré")
        return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def wait_for_services():
    """Attendre que les services démarrent"""
    print("⏳ Attente du démarrage des services...")
    
    max_attempts = 30
    attempt = 0
    
    while attempt < max_attempts:
        attempt += 1
        print(f"  Tentative {attempt}/{max_attempts}...")
        
        backend_ok = check_backend()
        frontend_ok = check_frontend()
        
        if backend_ok and frontend_ok:
            print("\n🎉 Tous les services sont démarrés !")
            return True
        
        if attempt < max_attempts:
            print("  Attente de 2 secondes...")
            time.sleep(2)
    
    print("\n⚠️ Timeout - Les services n'ont pas démarré dans le délai imparti")
    return False

def main():
    """Fonction principale"""
    print("🚀 Vérification des Services")
    print("=" * 40)
    
    if wait_for_services():
        print("\n📋 Instructions pour tester la lecture audio :")
        print("1. Ouvrez http://localhost:3000")
        print("2. Connectez-vous en tant qu'artiste")
        print("3. Allez dans l'onglet 'Bibliothèque'")
        print("4. Cliquez sur 'Écouter' sur un audio")
        print("5. Le lecteur flottant devrait apparaître en bas")
        
        print("\n🎵 Le son devrait maintenant fonctionner !")
        sys.exit(0)
    else:
        print("\n❌ Problèmes détectés :")
        print("- Vérifiez que le backend est démarré : cd Backend_audio && python start_backend.py")
        print("- Vérifiez que le frontend est démarré : npm run dev")
        sys.exit(1)

if __name__ == "__main__":
    main()
