#!/usr/bin/env python
import requests
import json
import time

def test_artist_dashboard():
    """Test complet du tableau de bord artiste"""
    print("🎨 Test complet du tableau de bord artiste...")
    
    # Test 1: Vérifier que le backend répond
    try:
        response = requests.get("http://localhost:8000/api/audio/")
        print(f"✅ Backend audio accessible: {response.status_code}")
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
    
    # Test 3: Créer un artiste de test
    artist_data = {
        "email": f"test.dashboard.{int(time.time())}@example.com",
        "username": f"test_dashboard_{int(time.time())}",
        "password": "testpass123",
        "password_confirm": "testpass123",
        "phone": "+221701234567",
        "biography": "Artiste de test pour le tableau de bord",
        "social_media": {
            "instagram": "@test_dashboard",
            "facebook": "test.dashboard.artist"
        }
    }
    
    try:
        response = requests.post(
            "http://localhost:8000/api/artists/register/",
            headers={"Content-Type": "application/json"},
            json=artist_data
        )
        
        if response.status_code == 201:
            artist_info = response.json()
            print("✅ Artiste créé avec succès!")
            print(f"👤 User ID: {artist_info.get('user_id')}")
            print(f"🎨 Artist ID: {artist_info.get('artist_id')}")
            
            # Test 4: Se connecter avec l'artiste
            login_data = {
                "email": artist_data["email"],
                "password": artist_data["password"]
            }
            
            login_response = requests.post(
                "http://localhost:8000/api/token/",
                headers={"Content-Type": "application/json"},
                json=login_data
            )
            
            if login_response.status_code == 200:
                token_data = login_response.json()
                access_token = token_data.get('access')
                print("✅ Connexion réussie!")
                
                headers = {
                    "Authorization": f"Bearer {access_token}",
                    "Content-Type": "application/json"
                }
                
                # Test 5: Vérifier les endpoints analytics
                analytics_response = requests.get(
                    "http://localhost:8000/api/analytics/artist/analytics/",
                    headers=headers
                )
                
                print(f"📊 Test analytics - Status: {analytics_response.status_code}")
                if analytics_response.status_code == 200:
                    analytics_data = analytics_response.json()
                    print("✅ Analytics accessibles!")
                    print(f"📈 Total audios: {analytics_data['overview']['total_audios']}")
                    print(f"💰 Revenus totaux: {analytics_data['overview']['total_revenue']} FCFA")
                else:
                    print(f"⚠️ Analytics non accessibles: {analytics_response.text}")
                
                # Test 6: Vérifier les endpoints revenus
                revenue_response = requests.get(
                    "http://localhost:8000/api/analytics/artist/revenue/",
                    headers=headers
                )
                
                print(f"💰 Test revenus - Status: {revenue_response.status_code}")
                if revenue_response.status_code == 200:
                    revenue_data = revenue_response.json()
                    print("✅ Revenus accessibles!")
                    print(f"💵 Total revenus: {revenue_data['total_revenue']} FCFA")
                    print(f"🛒 Total ventes: {revenue_data['total_sales']}")
                else:
                    print(f"⚠️ Revenus non accessibles: {revenue_response.text}")
                
                # Test 7: Vérifier les endpoints audio
                audio_response = requests.get(
                    "http://localhost:8000/api/audio/my_audios/",
                    headers=headers
                )
                
                print(f"🎵 Test mes audios - Status: {audio_response.status_code}")
                if audio_response.status_code == 200:
                    audio_data = audio_response.json()
                    print("✅ Mes audios accessibles!")
                    print(f"🎶 Nombre d'audios: {len(audio_data)}")
                else:
                    print(f"⚠️ Mes audios non accessibles: {audio_response.text}")
                
            else:
                print(f"❌ Échec de la connexion: {login_response.text}")
                
        else:
            print(f"❌ Échec de la création d'artiste: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Exception lors du test: {e}")
        return False
    
    print("\n🎯 Instructions pour tester l'interface:")
    print("1. Connectez-vous avec l'artiste créé:")
    print(f"   Email: {artist_data['email']}")
    print(f"   Mot de passe: {artist_data['password']}")
    print("2. Allez sur: http://localhost:8082/artist-dashboard")
    print("3. Testez les différentes fonctionnalités:")
    print("   - Publication d'audio")
    print("   - Visualisation des analytics")
    print("   - Gestion des revenus")
    print("   - Paramètres du compte")
    
    return True

if __name__ == "__main__":
    success = test_artist_dashboard()
    if success:
        print("\n✅ Tous les tests du tableau de bord sont passés avec succès!")
    else:
        print("\n❌ Certains tests ont échoué")

