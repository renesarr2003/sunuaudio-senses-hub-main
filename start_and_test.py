#!/usr/bin/env python3
"""
Script de démarrage et test automatique pour SunuAudio
"""

import os
import sys
import subprocess
import time
import requests
from pathlib import Path

def start_backend():
    """Démarre le backend Django"""
    print("🚀 Démarrage du backend Django...")
    
    backend_path = Path(__file__).parent / "Backend_audio" / "sunuaudio_backend"
    
    try:
        # Changer vers le répertoire du backend
        os.chdir(backend_path)
        
        # Démarrer le serveur en arrière-plan
        process = subprocess.Popen([
            sys.executable, "manage.py", "runserver", "0.0.0.0:8000"
        ], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        
        print("⏳ Attente du démarrage du serveur...")
        time.sleep(5)  # Attendre 5 secondes
        
        return process
        
    except Exception as e:
        print(f"❌ Erreur lors du démarrage du backend: {e}")
        return None

def test_connection():
    """Teste la connexion au backend"""
    print("🔍 Test de connexion...")
    
    try:
        # Test de base
        response = requests.get("http://localhost:8000/admin/", timeout=10)
        if response.status_code == 200:
            print("✅ Backend accessible")
            return True
        else:
            print(f"❌ Backend accessible mais erreur {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible")
        return False
    except Exception as e:
        print(f"❌ Erreur de connexion: {e}")
        return False

def test_api_endpoints():
    """Teste les endpoints API"""
    print("🔍 Test des endpoints API...")
    
    endpoints = [
        ("/api/token/", "Authentification"),
        ("/api/users/", "Utilisateurs"),
        ("/api/audio/", "Audio"),
        ("/api/playlists/", "Playlists"),
    ]
    
    results = {}
    
    for endpoint, name in endpoints:
        try:
            url = f"http://localhost:8000{endpoint}"
            response = requests.get(url, timeout=5)
            status = response.status_code
            
            if status == 200:
                print(f"  ✅ {name}: OK")
                results[endpoint] = "OK"
            elif status == 401:
                print(f"  ⚠️  {name}: Nécessite auth")
                results[endpoint] = "AUTH_REQUIRED"
            elif status == 404:
                print(f"  ❌ {name}: Non trouvé")
                results[endpoint] = "NOT_FOUND"
            else:
                print(f"  ❌ {name}: Erreur {status}")
                results[endpoint] = f"ERROR_{status}"
                
        except Exception as e:
            print(f"  ❌ {name}: Erreur {e}")
            results[endpoint] = "ERROR"
    
    return results

def main():
    """Fonction principale"""
    print("🎵 SunuAudio - Démarrage et test automatique")
    print("="*50)
    
    # Démarrer le backend
    process = start_backend()
    
    if not process:
        print("❌ Impossible de démarrer le backend")
        return
    
    # Tester la connexion
    if test_connection():
        print("✅ Backend démarré avec succès")
        
        # Tester les endpoints
        results = test_api_endpoints()
        
        # Résumé
        print("\n📊 Résumé:")
        working = sum(1 for r in results.values() if r in ["OK", "AUTH_REQUIRED"])
        total = len(results)
        print(f"Endpoints fonctionnels: {working}/{total}")
        
        print("\n🌐 URLs disponibles:")
        print("  - Backend: http://localhost:8000")
        print("  - Admin: http://localhost:8000/admin/")
        print("  - API Docs: http://localhost:8000/api/docs/")
        print("  - Frontend: http://localhost:8080")
        
        print("\n⏹️  Pour arrêter le backend, appuyez sur Ctrl+C")
        
        try:
            # Garder le processus en vie
            process.wait()
        except KeyboardInterrupt:
            print("\n👋 Arrêt du backend...")
            process.terminate()
    else:
        print("❌ Le backend n'est pas accessible")
        process.terminate()

if __name__ == "__main__":
    main() 