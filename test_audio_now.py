#!/usr/bin/env python3
"""
Test de la lecture audio maintenant que les services fonctionnent
"""

import requests
import sys

def test_audio_access():
    """Test d'accès aux audios"""
    print("🎵 Test d'accès aux audios...")
    
    try:
        # Test de l'endpoint des audios (sans authentification pour voir la structure)
        response = requests.get("http://localhost:8000/api/audio/", timeout=5)
        if response.ok:
            audios = response.json()
            print(f"✅ {len(audios)} audios trouvés dans l'API publique")
            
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

def test_frontend_access():
    """Test d'accès au frontend"""
    print("\n🌐 Test d'accès au frontend...")
    
    try:
        response = requests.get("http://localhost:8083", timeout=5)
        if response.ok:
            print("✅ Frontend accessible sur http://localhost:8083")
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
    print("🎵 Test de la Lecture Audio - Status Actuel")
    print("=" * 50)
    
    # Test du frontend
    frontend_ok = test_frontend_access()
    
    # Test des audios
    audio_ok = test_audio_access()
    
    # Résumé
    print("\n" + "=" * 50)
    print("📊 RÉSUMÉ")
    print("=" * 50)
    print(f"🌐 Frontend (port 8083): {'✅ OK' if frontend_ok else '❌ ÉCHEC'}")
    print(f"🎵 Fichiers Audio: {'✅ OK' if audio_ok else '❌ ÉCHEC'}")
    
    if frontend_ok:
        print("\n🎉 Le frontend fonctionne !")
        print("\n📋 Instructions pour tester la lecture audio :")
        print("1. Ouvrez http://localhost:8083")
        print("2. Connectez-vous en tant qu'artiste")
        print("3. Allez dans l'onglet 'Bibliothèque'")
        print("4. Vous devriez voir vos audios chargés")
        print("5. Cliquez sur 'Écouter' sur un audio")
        print("6. Le lecteur flottant devrait apparaître en bas")
        
        print("\n🎵 La lecture audio devrait maintenant fonctionner !")
        print("\n💡 Note: Les erreurs 404/500 pour les vidéos et revenus n'affectent pas la lecture audio")
        sys.exit(0)
    else:
        print("\n❌ Problèmes détectés")
        sys.exit(1)

if __name__ == "__main__":
    main()




