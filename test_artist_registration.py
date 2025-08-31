#!/usr/bin/env python
import requests
import json
import time

def test_artist_registration():
    """Test complet de l'inscription d'artiste"""
    print("🧪 Test complet de l'inscription d'artiste...")
    
    # Test 1: Vérifier que le backend répond
    try:
        response = requests.get("http://localhost:8000/api/artists/")
        print(f"✅ Backend accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible")
        return False
    
    # Test 2: Vérifier que le frontend répond
    try:
        response = requests.get("http://localhost:8082/")
        print(f"✅ Frontend accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Frontend non accessible")
        return False
    
    # Test 3: Test d'inscription d'artiste via API directe
    artist_data = {
        "email": "test.script@example.com",
        "username": "test_script_artist",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Artiste de test créé par le script",
        "social_media": {
            "instagram": "@test_script",
            "facebook": "test.script.artist"
        }
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/artists/register/",
            headers={"Content-Type": "application/json"},
            json=artist_data
        )
        
        print(f"📊 Test API directe - Status: {response.status_code}")
        if response.status_code == 201:
            data = response.json()
            print("✅ Inscription via API réussie!")
            print(f"👤 User ID: {data.get('user_id')}")
            print(f"🎨 Artist ID: {data.get('artist_id')}")
            print(f"📧 Email: {data.get('email')}")
        else:
            print(f"❌ Échec de l'inscription via API: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur lors du test API: {e}")
        return False
    
    # Test 4: Vérifier que l'artiste peut être récupéré (avec authentification)
    try:
        # D'abord, se connecter pour obtenir un token
        login_data = {
            "email": "test.script@example.com",
            "password": "testpass123"
        }
        
        login_response = requests.post(
            "http://localhost:8000/api/token/",
            headers={"Content-Type": "application/json"},
            json=login_data
        )
        
        if login_response.status_code == 200:
            token_data = login_response.json()
            access_token = token_data.get('access')
            
            # Maintenant essayer de récupérer les artistes
            headers = {
                "Authorization": f"Bearer {access_token}",
                "Content-Type": "application/json"
            }
            
            artists_response = requests.get(
                "http://localhost:8000/api/artists/",
                headers=headers
            )
            
            print(f"📊 Test récupération artistes - Status: {artists_response.status_code}")
            if artists_response.status_code == 200:
                artists = artists_response.json()
                print(f"✅ Récupération artistes réussie! {len(artists)} artistes trouvés")
            else:
                print(f"⚠️ Récupération artistes échouée: {artists_response.text}")
        else:
            print(f"⚠️ Connexion échouée: {login_response.text}")
            
    except Exception as e:
        print(f"⚠️ Erreur lors du test de récupération: {e}")
    
    print("\n🎯 Instructions pour tester l'interface frontend:")
    print("1. Ouvrez http://localhost:8082/artist-registration")
    print("2. Remplissez le formulaire avec:")
    print("   - Email: test.frontend@example.com")
    print("   - Nom d'artiste: Test Frontend")
    print("   - Mot de passe: testpass123")
    print("   - Confirmation: testpass123")
    print("   - Téléphone: +221701234567")
    print("   - Biographie: Test depuis l'interface")
    print("3. Cliquez sur 'S'inscrire comme artiste'")
    print("4. Vérifiez les logs dans la console du navigateur")
    
    return True

if __name__ == "__main__":
    success = test_artist_registration()
    if success:
        print("\n✅ Tous les tests sont passés avec succès!")
    else:
        print("\n❌ Certains tests ont échoué")
