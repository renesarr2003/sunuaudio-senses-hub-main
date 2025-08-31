#!/usr/bin/env python3
"""
Script pour créer un utilisateur de test avec un mot de passe connu
"""

import os
import sys
import django

# Ajouter le chemin du projet Django
sys.path.append('Backend_audio/sunuaudio_backend')

# Configurer Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User, UserProfile
from django.utils import timezone

def create_test_user():
    """Créer un utilisateur de test"""
    
    email = "test@example.com"
    password = "testpassword123"
    
    print(f"🔧 Création d'un utilisateur de test: {email}")
    
    try:
        # Supprimer l'utilisateur s'il existe
        User.objects.filter(email=email).delete()
        
        # Créer un nouvel utilisateur
        user = User.objects.create_user(
            email=email,
            username="Test User",
            password=password
        )
        
        # Mettre à jour les champs supplémentaires
        user.role = "user"
        user.phone = "123456789"
        user.registration_ip = "127.0.0.1"
        user.date_registered = timezone.now()
        user.save()
        
        # Créer le profil
        UserProfile.objects.create(
            user=user,
            preferences={
                'theme': 'light',
                'language': 'fr',
                'notifications': True
            },
            social_media={},
            favorite_genres=[]
        )
        
        print(f"✅ Utilisateur créé:")
        print(f"  - ID: {user.id}")
        print(f"  - Email: {user.email}")
        print(f"  - Mot de passe: {password}")
        print(f"  - Mot de passe défini: {'Oui' if user.password else 'Non'}")
        
        # Vérifier le mot de passe
        password_valid = user.check_password(password)
        print(f"  - Mot de passe valide: {'✅ Oui' if password_valid else '❌ Non'}")
        
        return user
        
    except Exception as e:
        print(f"❌ Erreur lors de la création: {e}")
        return None

if __name__ == "__main__":
    print("🔧 Création d'un utilisateur de test")
    print("=" * 40)
    
    test_user = create_test_user()
    
    if test_user:
        print(f"\n🧪 Informations de test:")
        print(f"Email: {test_user.email}")
        print(f"Mot de passe: testpassword123")
        print(f"URL de connexion: http://localhost:8000/api/token/")
    
    print("\n✅ Utilisateur de test créé") 