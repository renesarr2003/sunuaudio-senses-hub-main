#!/usr/bin/env python3
"""
Script pour démarrer le backend Django SunuAudio
"""

import os
import sys
import subprocess
from pathlib import Path

def setup_environment():
    """Configure l'environnement pour le développement"""
    # Chemin vers le projet Django
    django_path = Path(__file__).parent / "sunuaudio_backend"
    
    # Variables d'environnement pour le développement
    env_vars = {
        'SECRET_KEY': 'dev-secret-key-change-in-production',
        'DEBUG': 'True',
        'ALLOWED_HOSTS': 'localhost,127.0.0.1',
        'DB_NAME': 'sunuaudio_db',
        'DB_USER': 'postgres',
        'DB_PASSWORD': 'password',
        'DB_HOST': 'localhost',
        'DB_PORT': '5432',
        'REDIS_URL': 'redis://127.0.0.1:6379/1',
        'CORS_ALLOWED_ORIGINS': 'http://localhost:8080,http://127.0.0.1:8080',
    }
    
    # Définir les variables d'environnement
    for key, value in env_vars.items():
        os.environ[key] = value
    
    return django_path

def check_dependencies():
    """Vérifie que les dépendances sont installées"""
    try:
        import django
        import rest_framework
        import corsheaders
        print("✅ Toutes les dépendances Django sont installées")
        return True
    except ImportError as e:
        print(f"❌ Dépendance manquante: {e}")
        print("Installez les dépendances avec: pip install -r requirements.txt")
        return False

def run_migrations():
    """Exécute les migrations Django"""
    try:
        print("🔄 Application des migrations...")
        subprocess.run([
            sys.executable, "manage.py", "makemigrations"
        ], cwd=django_path, check=True)
        
        subprocess.run([
            sys.executable, "manage.py", "migrate"
        ], cwd=django_path, check=True)
        print("✅ Migrations appliquées avec succès")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Erreur lors des migrations: {e}")
        return False

def create_superuser():
    """Crée un superutilisateur pour les tests"""
    try:
        print("🔄 Création d'un superutilisateur...")
        # Utiliser subprocess avec input pour créer l'utilisateur
        result = subprocess.run([
            sys.executable, "manage.py", "createsuperuser",
            "--noinput",
            "--username=admin",
            "--email=admin@sunuaudio.com"
        ], cwd=django_path, capture_output=True, text=True)
        
        if result.returncode == 0:
            print("✅ Superutilisateur créé: admin/admin")
        else:
            print("⚠️ Superutilisateur déjà existant ou erreur")
        return True
    except Exception as e:
        print(f"❌ Erreur lors de la création du superutilisateur: {e}")
        return False

def start_server():
    """Démarre le serveur Django"""
    try:
        print("🚀 Démarrage du serveur Django...")
        print("📍 URL: http://localhost:8000")
        print("📚 API Docs: http://localhost:8000/api/docs/")
        print("🔧 Admin: http://localhost:8000/admin/")
        print("⏹️  Arrêter avec Ctrl+C")
        
        subprocess.run([
            sys.executable, "manage.py", "runserver", "0.0.0.0:8000"
        ], cwd=django_path)
    except KeyboardInterrupt:
        print("\n👋 Serveur arrêté")
    except Exception as e:
        print(f"❌ Erreur lors du démarrage du serveur: {e}")

def main():
    """Fonction principale"""
    print("🎵 SunuAudio Backend - Démarrage")
    print("=" * 50)
    
    # Configuration de l'environnement
    global django_path
    django_path = setup_environment()
    
    # Vérification des dépendances
    if not check_dependencies():
        return
    
    # Changement vers le répertoire Django
    os.chdir(django_path)
    
    # Application des migrations
    if not run_migrations():
        return
    
    # Création du superutilisateur
    create_superuser()
    
    # Démarrage du serveur
    start_server()

if __name__ == "__main__":
    main() 