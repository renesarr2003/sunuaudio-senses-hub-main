#!/usr/bin/env python
import os
import django
import requests
import json

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User

def setup_database():
    """Configurer la base de données"""
    try:
        os.system('python manage.py makemigrations')
        os.system('python manage.py migrate')
        print("✅ Base de données configurée")
        return True
    except Exception as e:
        print(f"❌ Erreur configuration DB: {e}")
        return False

def create_test_user():
    """Créer un utilisateur de test"""
    try:
        # Vérifier si l'utilisateur existe déjà
        if User.objects.filter(email='renemalleysarr@gmail.com').exists():
            print("✅ Utilisateur test existe déjà")
            return True
        
        # Créer l'utilisateur de test
        user = User.objects.create_user(
            email='renemalleysarr@gmail.com',
            password='password123',
            username='renemalleysarr'
        )
        
        print(f"✅ Utilisateur test créé: {user.email}")
        return True
        
    except Exception as e:
        print(f"❌ Erreur création utilisateur: {e}")
        return False

def test_backend_connection():
    """Tester la connexion au backend"""
    try:
        response = requests.get('http://localhost:8000/api/')
        print(f"✅ Backend accessible: {response.status_code}")
        return True
    except requests.exceptions.ConnectionError:
        print("❌ Backend non accessible - démarrez le serveur")
        return False

def test_authentication():
    """Tester l'authentification"""
    try:
        credentials = {
            'email': 'renemalleysarr@gmail.com',
            'password': 'password123'
        }
        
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
            print(f"❌ Erreur auth: {response.status_code}")
            print(f"Réponse: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Erreur test auth: {e}")
        return False

def main():
    print("🔧 Configuration complète de la connexion...")
    
    # 1. Configurer la DB
    if not setup_database():
        return
    
    # 2. Créer l'utilisateur
    if not create_test_user():
        return
    
    # 3. Tester la connexion
    if not test_backend_connection():
        print("\n📋 Instructions:")
        print("1. Ouvrez un nouveau terminal")
        print("2. cd sunuaudio-senses-hub-main\\Backend_audio\\sunuaudio_backend")
        print("3. python manage.py runserver 8000")
        return
    
    # 4. Tester l'authentification
    test_authentication()
    
    print("\n✅ Configuration terminée!")
    print("🔑 Identifiants de test:")
    print("   Email: renemalleysarr@gmail.com")
    print("   Mot de passe: password123")

if __name__ == '__main__':
    main() 