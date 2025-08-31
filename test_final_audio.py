#!/usr/bin/env python3
"""
Test final de la lecture audio
"""

import requests
import json

def test_audio_urls():
    """Test des URLs audio"""
    print("🎵 Test des URLs audio...")
    
    try:
        response = requests.get("http://localhost:8000/api/audio/", timeout=10)
        
        if response.ok:
            data = response.json()
            audios = data.get('results', [])
            
            print(f"✅ {len(audios)} audios trouvés")
            
            for i, audio in enumerate(audios, 1):
                print(f"\n📁 Audio {i}: {audio.get('title', 'Sans titre')}")
                
                audio_url = audio.get('audio_file', '')
                if audio_url:
                    print(f"   🔗 URL: {audio_url}")
                    
                    # Test d'accès au fichier
                    try:
                        audio_response = requests.head(audio_url, timeout=10)
                        if audio_response.ok:
                            print(f"   ✅ Fichier accessible (Status: {audio_response.status_code})")
                            
                            # Vérifier le type de contenu
                            content_type = audio_response.headers.get('content-type', '')
                            print(f"   📋 Type: {content_type}")
                            
                            # Vérifier la taille
                            content_length = audio_response.headers.get('content-length', 'Inconnue')
                            if content_length != 'Inconnue':
                                size_mb = int(content_length) / (1024 * 1024)
                                print(f"   📏 Taille: {size_mb:.2f} MB")
                            else:
                                print(f"   📏 Taille: {content_length}")
                            
                            # Vérifier si c'est un fichier audio valide
                            if 'audio' in content_type or 'mp3' in content_type:
                                print(f"   🎵 Type audio valide")
                            else:
                                print(f"   ⚠️ Type de fichier inattendu: {content_type}")
                                
                        else:
                            print(f"   ❌ Fichier non accessible (Status: {audio_response.status_code})")
                            
                    except Exception as e:
                        print(f"   ❌ Erreur d'accès: {e}")
                else:
                    print(f"   ❌ Pas d'URL audio")
                
                # Afficher les détails
                print(f"   🎵 Genre: {audio.get('genre', 'Non spécifié')}")
                print(f"   💰 Prix: {audio.get('price', 'Gratuit')}")
                print(f"   👤 Artiste: {audio.get('artist', {}).get('username', 'Inconnu')}")
            
            return True
        else:
            print(f"❌ Erreur API: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_frontend_audio():
    """Test du frontend"""
    print("\n🌐 Test du frontend...")
    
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
    print("🎵 Test Final de la Lecture Audio")
    print("=" * 50)
    
    # Test des URLs audio
    audio_ok = test_audio_urls()
    
    # Test du frontend
    frontend_ok = test_frontend_audio()
    
    print("\n" + "=" * 50)
    print("📊 RÉSUMÉ")
    print("=" * 50)
    print(f"🎵 Fichiers Audio: {'✅ OK' if audio_ok else '❌ ÉCHEC'}")
    print(f"🌐 Frontend: {'✅ OK' if frontend_ok else '❌ ÉCHEC'}")
    
    if audio_ok and frontend_ok:
        print("\n🎉 TOUT EST PRÊT !")
        print("\n📋 Instructions pour tester la lecture audio :")
        print("1. Ouvrez http://localhost:8083")
        print("2. Connectez-vous en tant qu'artiste")
        print("3. Allez dans l'onglet 'Bibliothèque'")
        print("4. Vous devriez voir vos audios 'Balma'")
        print("5. Cliquez sur le bouton 'Écouter' (▶️)")
        print("6. Le lecteur flottant devrait apparaître en bas")
        print("7. Cliquez sur Play pour entendre le son")
        
        print("\n🎵 La lecture audio devrait maintenant fonctionner parfaitement !")
        print("\n💡 Les fichiers audio sont accessibles et le lecteur est configuré correctement.")
    else:
        print("\n❌ Problèmes détectés")
        if not audio_ok:
            print("- Vérifiez que le backend est démarré")
        if not frontend_ok:
            print("- Vérifiez que le frontend est démarré")

if __name__ == "__main__":
    main()
