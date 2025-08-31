#!/usr/bin/env python
import os
import django

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'sunuaudio_backend.settings')
django.setup()

from users.models import User

def create_admin_user():
    try:
        # Vérifier si l'admin existe déjà
        if User.objects.filter(email='admin@sunuaudio.com').exists():
            print("L'utilisateur admin existe déjà!")
            return
        
        # Créer l'utilisateur admin
        admin_user = User.objects.create_superuser(
            email='admin@sunuaudio.com',
            password='admin123456',
            username='admin'
        )
        
        print(f"Utilisateur admin créé avec succès!")
        print(f"Email: {admin_user.email}")
        print(f"Username: {admin_user.username}")
        print(f"Role: {admin_user.role}")
        
    except Exception as e:
        print(f"Erreur lors de la création de l'admin: {e}")

if __name__ == '__main__':
    create_admin_user() 