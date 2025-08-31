#!/usr/bin/env python3
"""
Test d'accessibilité des fichiers audio
"""

import requests
import json
import sys

def test_audio_files():
    """Test d'accès aux fichiers audio"""
    print("🎵 Test d'accessibilité des fichiers audio...")
    
    try:
        # Test de l'endpoint des audios
        response = requests.get("http://localhost:8000/api/audio/", timeout=10)
        
        if response.ok:
            audios = response.json()
            print(f"✅ {len(audios)} audios trouvés")
            
            # Vérifier si audios est une liste
            if isinstance(audios, list):
                for i, audio in enumerate(audios, 1):
                    print(f"\n📁 Audio {i}: {audio.get('title', 'Sans titre') if isinstance(audio, dict) else str(audio)}")
                    
                    if isinstance(audio, dict) and audio.get('audio_file'):
                        audio_url = f"http://localhost:8000{audio['audio_file']}"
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
                                print(f"   📏 Taille: {content_length} bytes")
                                
                            else:
                                print(f"   ❌ Fichier non accessible (Status: {audio_response.status_code})")
                                
                        except Exception as e:
                            print(f"   ❌ Erreur d'accès: {e}")
                    else:
                        print(f"   ❌ Pas de fichier audio associé ou format invalide")
                    
                    # Afficher les détails de l'audio si c'est un dictionnaire
                    if isinstance(audio, dict):
                        print(f"   🎵 Genre: {audio.get('genre', 'Non spécifié')}")
                        print(f"   💰 Prix: {audio.get('price', 'Gratuit')}")
                        print(f"   📅 Date: {audio.get('created_at', 'Non spécifiée')}")
            else:
                print(f"   📋 Format de réponse: {type(audios)}")
                print(f"   📄 Contenu: {audios}")
            
            return True
        else:
            print(f"❌ Erreur API: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur: {e}")
        return False

def test_direct_audio_access():
    """Test d'accès direct aux fichiers audio"""
    print("\n🎵 Test d'accès direct aux fichiers audio...")
    
    # URLs possibles pour les fichiers audio
    possible_paths = [
        "/media/audio/",
        "/static/audio/",
        "/uploads/audio/",
        "/files/audio/"
    ]
    
    for path in possible_paths:
        try:
            url = f"http://localhost:8000{path}"
            response = requests.head(url, timeout=5)
            print(f"   🔍 {url}: {'✅ Accessible' if response.ok else '❌ Non accessible'}")
        except:
            print(f"   🔍 {url}: ❌ Erreur de connexion")

def main():
    """Fonction principale"""
    print("🎵 Test des Fichiers Audio")
    print("=" * 40)
    
    # Test des fichiers audio
    success = test_audio_files()
    
    # Test d'accès direct
    test_direct_audio_access()
    
    print("\n" + "=" * 40)
    if success:
        print("🎉 Test terminé !")
        print("\n📋 Instructions pour tester la lecture :")
        print("1. Ouvrez http://localhost:8083")
        print("2. Connectez-vous en tant qu'artiste")
        print("3. Allez dans 'Bibliothèque'")
        print("4. Cliquez sur 'Écouter' sur un audio")
        print("5. Le lecteur devrait apparaître en bas")
        print("6. Cliquez sur Play pour entendre le son")
    else:
        print("❌ Problèmes détectés avec les fichiers audio")

if __name__ == "__main__":
    main()
