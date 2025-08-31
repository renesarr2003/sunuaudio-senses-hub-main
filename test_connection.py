#!/usr/bin/env python
import os
import django
import requests
import json

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User

def test_backend_connection():
    """Test de la connexion au backend"""
    try:
        # Test de l'endpoint principal
        response = requests.get('http://localhost:8000/api/')
        print(f"✅ Backend accessible: {response.status_code}")
        
        # Test de l'endpoint d'authentification
        response = requests.get('http://localhost:8000/api/token/')
        print(f"✅ Endpoint token accessible: {response.status_code}")
        
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible - vérifiez que le serveur Django fonctionne")
        return False
    
    return True

def create_test_user():
    """Créer un utilisateur de test"""
    try:
        # Vérifier si l'utilisateur existe déjà
        if User.objects.filter(email='test@sunuaudio.com').exists():
            print("✅ Utilisateur de test existe déjà")
            return True
        
        # Créer l'utilisateur de test
        user = User.objects.create_user(
            email='test@sunuaudio.com',
            password='test123456',
            username='testuser'
        )
        
        print(f"✅ Utilisateur de test créé: {user.email}")
        return True
        
    except Exception as e:
        print(f"❌ Erreur lors de la création de l'utilisateur: {e}")
        return False

def test_authentication():
    """Tester l'authentification"""
    try:
        # Données de test
        credentials = {
            'email': 'test@sunuaudio.com',
            'password': 'test123456'
        }
        
        # Test de connexion
        response = requests.post(
            'http://localhost:8000/api/token/',
            json=credentials,
            headers={'Content-Type': 'application/json'}
        )
        
        if response.status_code == 200:
            data = response.json()
            print("✅ Authentification réussie!")
            print(f"Token: {data.get('access', 'N/A')[:20]}...")
            return True
        else:
            print(f"❌ Erreur d'authentification: {response.status_code}")
            print(f"Réponse: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur lors du test d'authentification: {e}")
        return False

if __name__ == '__main__':
    print("🔍 Test de connexion au backend...")
    
    if test_backend_connection():
        print("\n👤 Création d'un utilisateur de test...")
        if create_test_user():
            print("\n🔐 Test d'authentification...")
            test_authentication()
    
    print("\n✅ Tests terminés!") 