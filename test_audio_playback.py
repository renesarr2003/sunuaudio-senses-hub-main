#!/usr/bin/env python3
"""
Script de test pour vérifier la lecture audio
"""

import requests
import time
import sys

def test_backend_connectivity():
    """Test de connectivité avec le backend"""
    print("🔍 Test de connectivité avec le backend...")
    
    try:
        response = requests.get("http://localhost:8000/api/", timeout=5)
        if response.ok:
            print("✅ Backend accessible")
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

def test_audio_files():
    """Test d'accès aux fichiers audio"""
    print("\n🎵 Test d'accès aux fichiers audio...")
    
    # Test de l'endpoint des audios
    try:
        response = requests.get("http://localhost:8000/api/audio/my_audios/", timeout=5)
        if response.ok:
            audios = response.json()
            print(f"✅ {len(audios)} audios trouvés")
            
            for audio in audios:
                print(f"  📁 {audio.get('title', 'Sans titre')}")
                if audio.get('audio_file'):
                    audio_url = f"http://localhost:8000{audio['audio_file']}"
                    print(f"    🔗 URL: {audio_url}")
                    
                    # Test d'accès au fichier audio
                    try:
                        audio_response = requests.head(audio_url, timeout=5)
                        if audio_response.ok:
                            print(f"    ✅ Fichier audio accessible")
                        else:
                            print(f"    ❌ Fichier audio non accessible (Status: {audio_response.status_code})")
                    except Exception as e:
                        print(f"    ❌ Erreur d'accès au fichier: {e}")
                else:
                    print(f"    ❌ Pas de fichier audio associé")
            
            return True
        else:
            print(f"❌ Erreur lors de la récupération des audios: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_frontend():
    """Test de connectivité avec le frontend"""
    print("\n🌐 Test de connectivité avec le frontend...")
    
    try:
        response = requests.get("http://localhost:3000", timeout=5)
        if response.ok:
            print("✅ Frontend accessible")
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

def main():
    """Fonction principale"""
    print("🎵 Test de la Lecture Audio")
    print("=" * 40)
    
    # Test du backend
    backend_ok = test_backend_connectivity()
    
    if backend_ok:
        # Test des fichiers audio
        audio_ok = test_audio_files()
    else:
        audio_ok = False
    
    # Test du frontend
    frontend_ok = test_frontend()
    
    # Résumé
    print("\n" + "=" * 40)
    print("📊 RÉSUMÉ DES TESTS")
    print("=" * 40)
    print(f"🔧 Backend: {'✅ OK' if backend_ok else '❌ ÉCHEC'}")
    print(f"🎵 Fichiers Audio: {'✅ OK' if audio_ok else '❌ ÉCHEC'}")
    print(f"🌐 Frontend: {'✅ OK' if frontend_ok else '❌ ÉCHEC'}")
    
    if backend_ok and audio_ok and frontend_ok:
        print("\n🎉 Tous les tests sont passés !")
        print("🎵 La lecture audio devrait fonctionner correctement.")
        print("\n📋 Instructions de test :")
        print("1. Ouvrez http://localhost:3000")
        print("2. Connectez-vous en tant qu'artiste")
        print("3. Allez dans l'onglet 'Bibliothèque'")
        print("4. Cliquez sur 'Écouter' sur un audio")
        print("5. Le lecteur flottant devrait apparaître en bas")
        sys.exit(0)
    else:
        print("\n⚠️ Certains tests ont échoué.")
        if not backend_ok:
            print("  • Démarrez le backend: cd Backend_audio && python start_backend.py")
        if not frontend_ok:
            print("  • Démarrez le frontend: npm run dev")
        if not audio_ok and backend_ok:
            print("  • Vérifiez que des audios ont été uploadés")
        sys.exit(1)

if __name__ == "__main__":
    main()
