#!/usr/bin/env python3
"""
Script de test pour vérifier la connectivité avec le backend Django
"""

import requests
import json
import sys
from datetime import datetime

# Configuration
BASE_URL = "http://localhost:8000/api"
ENDPOINTS = [
    "/",
    "/videos/my_videos/",
    "/analytics/artist/revenue/",
    "/analytics/artist/analytics/",
    "/audio/my_audios/"
]

def test_connectivity():
    """Test de connectivité générale"""
    print("🧪 Test de connectivité générale...")
    try:
        response = requests.get(f"{BASE_URL}/", timeout=5)
        if response.ok:
            print("✅ Serveur accessible")
            return True
        else:
            print(f"❌ Erreur {response.status_code}: {response.status_text}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Impossible de se connecter au serveur")
        print("   Vérifiez que le serveur Django est démarré sur le port 8000")
        return False
    except Exception as e:
        print(f"❌ Erreur inattendue: {e}")
        return False

def test_endpoints():
    """Test des endpoints spécifiques"""
    print("\n🌐 Test des endpoints...")
    results = []
    
    for endpoint in ENDPOINTS:
        print(f"\n📡 Test de {endpoint}")
        try:
            response = requests.get(f"{BASE_URL}{endpoint}", timeout=5)
            if response.ok:
                print(f"✅ OK - Status: {response.status_code}")
                results.append({
                    "endpoint": endpoint,
                    "success": True,
                    "status": response.status_code,
                    "message": "Endpoint accessible"
                })
            else:
                print(f"❌ ÉCHEC - Status: {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Erreur: {error_data.get('detail', 'Erreur inconnue')}")
                except:
                    print(f"   Erreur: {response.text[:100]}")
                results.append({
                    "endpoint": endpoint,
                    "success": False,
                    "status": response.status_code,
                    "message": f"Erreur {response.status_code}"
                })
        except requests.exceptions.ConnectionError:
            print("❌ Impossible de se connecter")
            results.append({
                "endpoint": endpoint,
                "success": False,
                "message": "Connexion impossible"
            })
        except Exception as e:
            print(f"❌ Erreur: {e}")
            results.append({
                "endpoint": endpoint,
                "success": False,
                "message": str(e)
            })
    
    return results

def check_django_server():
    """Vérifier si le serveur Django est démarré"""
    print("\n🔍 Vérification du serveur Django...")
    
    # Test de base
    try:
        response = requests.get("http://localhost:8000/", timeout=3)
        if response.status_code == 302:  # Redirection vers /admin/
            print("✅ Serveur Django détecté (redirection vers admin)")
            return True
        elif response.ok:
            print("✅ Serveur Django accessible")
            return True
        else:
            print(f"⚠️ Serveur répond mais avec un status inattendu: {response.status_code}")
            return True
    except requests.exceptions.ConnectionError:
        print("❌ Serveur Django non accessible")
        return False
    except Exception as e:
        print(f"❌ Erreur lors de la vérification: {e}")
        return False

def generate_report(connectivity, endpoints_results):
    """Générer un rapport de test"""
    print("\n" + "="*50)
    print("📊 RAPPORT DE TEST")
    print("="*50)
    
    print(f"🕐 Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"🌐 URL de base: {BASE_URL}")
    print(f"✅ Connectivité: {'OK' if connectivity else 'ÉCHEC'}")
    
    success_count = sum(1 for r in endpoints_results if r["success"])
    print(f"🌐 Endpoints testés: {len(endpoints_results)}")
    print(f"✅ Endpoints fonctionnels: {success_count}")
    print(f"❌ Endpoints en échec: {len(endpoints_results) - success_count}")
    
    if endpoints_results:
        print("\n📋 Détail des endpoints:")
        for result in endpoints_results:
            status = "✅" if result["success"] else "❌"
            print(f"  {status} {result['endpoint']}")
            if not result["success"]:
                print(f"     Erreur: {result['message']}")
    
    # Recommandations
    print("\n💡 Recommandations:")
    if not connectivity:
        print("  • Démarrez le serveur Django avec: python manage.py runserver")
        print("  • Vérifiez que le port 8000 n'est pas utilisé par un autre service")
    
    failed_endpoints = [r for r in endpoints_results if not r["success"]]
    if failed_endpoints:
        print("  • Vérifiez que les endpoints sont correctement configurés dans urls.py")
        print("  • Vérifiez les permissions d'authentification si nécessaire")
    
    if connectivity and all(r["success"] for r in endpoints_results):
        print("  • Tous les tests sont passés avec succès !")

def main():
    """Fonction principale"""
    print("🚀 Démarrage du diagnostic du backend Django")
    print("="*50)
    
    # Test de connectivité
    connectivity = test_connectivity()
    
    # Vérification du serveur Django
    django_ok = check_django_server()
    
    # Test des endpoints
    endpoints_results = test_endpoints()
    
    # Génération du rapport
    generate_report(connectivity, endpoints_results)
    
    # Code de sortie
    if connectivity and all(r["success"] for r in endpoints_results):
        print("\n🎉 Tous les tests sont passés avec succès !")
        sys.exit(0)
    else:
        print("\n⚠️ Certains tests ont échoué. Vérifiez la configuration.")
        sys.exit(1)

if __name__ == "__main__":
    main()
