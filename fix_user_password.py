#!/usr/bin/env python3
"""
Script pour vérifier et corriger le mot de passe d'un utilisateur
"""

import os
import sys
import django

# Ajouter le chemin du projet Django
sys.path.append('Backend_audio/sunuaudio_backend')

# Configurer Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User
from django.contrib.auth import authenticate

def fix_user_password():
    """Vérifier et corriger le mot de passe d'un utilisateur"""
    
    email = "Stagekanate@gmail.com"
    password = "sarr2003"
    
    print(f"🔧 Vérification de l'utilisateur: {email}")
    
    try:
        # Récupérer l'utilisateur
        user = User.objects.get(email=email)
        print(f"✅ Utilisateur trouvé:")
        print(f"  - ID: {user.id}")
        print(f"  - Email: {user.email}")
        print(f"  - Username: {user.username}")
        print(f"  - Mot de passe défini: {'Oui' if user.password else 'Non'}")
        
        # Vérifier le mot de passe actuel
        password_valid = user.check_password(password)
        print(f"  - Mot de passe '{password}' valide: {'✅ Oui' if password_valid else '❌ Non'}")
        
        if not password_valid:
            print(f"\n🔧 Correction du mot de passe...")
            # Définir le nouveau mot de passe
            user.set_password(password)
            user.save()
            print(f"✅ Mot de passe mis à jour")
            
            # Vérifier à nouveau
            password_valid = user.check_password(password)
            print(f"  - Mot de passe '{password}' valide après correction: {'✅ Oui' if password_valid else '❌ Non'}")
        
        # Tester l'authentification Django
        auth_user = authenticate(username=email, password=password)
        print(f"  - Authentification Django: {'✅ Réussie' if auth_user else '❌ Échouée'}")
        
        return user
        
    except User.DoesNotExist:
        print(f"❌ Utilisateur non trouvé: {email}")
        
        # Lister tous les utilisateurs
        print("\n👥 Utilisateurs existants:")
        for user in User.objects.all():
            print(f"  - {user.email} (ID: {user.id})")
        
        return None

if __name__ == "__main__":
    print("🔧 Correction du mot de passe utilisateur")
    print("=" * 40)
    
    user = fix_user_password()
    
    if user:
        print(f"\n🧪 Test de connexion:")
        print(f"Email: {user.email}")
        print(f"Mot de passe: sarr2003")
        print(f"URL: http://localhost:8000/api/auth/login/")
    
    print("\n✅ Correction terminée") 