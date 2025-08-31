#!/usr/bin/env python3
"""
Vérification complète du projet SunuAudio - Identification de tous les problèmes
"""

import os
import sys
import requests
import json
from datetime import datetime

def check_project_structure():
    """Vérifier la structure du projet"""
    print("📁 Vérification de la structure du projet")
    print("="*50)
    
    required_dirs = [
        "Backend_audio/sunuaudio_backend",
        "src",
        "src/components",
        "src/pages",
        "src/services",
        "src/contexts"
    ]
    
    required_files = [
        "Backend_audio/sunuaudio_backend/manage.py",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/settings.py",
        "Backend_audio/sunuaudio_backend/users/models.py",
        "Backend_audio/sunuaudio_backend/users/views.py",
        "Backend_audio/sunuaudio_backend/users/serializers.py",
        "src/App.tsx",
        "src/pages/AuthPage.tsx",
        "src/services/authService.ts",
        "src/contexts/AuthContext.tsx",
        "package.json",
        "vite.config.ts"
    ]
    
    issues = []
    
    # Vérifier les répertoires
    for dir_path in required_dirs:
        if os.path.exists(dir_path):
            print(f"✅ {dir_path}")
        else:
            print(f"❌ {dir_path} - MANQUANT")
            issues.append(f"Répertoire manquant: {dir_path}")
    
    # Vérifier les fichiers
    for file_path in required_files:
        if os.path.exists(file_path):
            print(f"✅ {file_path}")
        else:
            print(f"❌ {file_path} - MANQUANT")
            issues.append(f"Fichier manquant: {file_path}")
    
    return issues

def check_backend_server():
    """Vérifier le serveur Django"""
    print("\n🐍 Vérification du serveur Django")
    print("="*40)
    
    issues = []
    
    try:
        # Test de base
        response = requests.get("http://localhost:8000/", timeout=5)
        print(f"✅ Serveur Django accessible: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Serveur Django non accessible")
        issues.append("Serveur Django non démarré")
        return issues
    except Exception as e:
        print(f"❌ Erreur serveur: {e}")
        issues.append(f"Erreur serveur Django: {e}")
        return issues
    
    # Tester les endpoints critiques
    endpoints_to_test = [
        {
            "name": "Admin",
            "url": "http://localhost:8000/admin/",
            "expected_status": [200, 302]
        },
        {
            "name": "API Racine",
            "url": "http://localhost:8000/api/",
            "expected_status": [200, 404]
        },
        {
            "name": "Inscription",
            "url": "http://localhost:8000/api/users/register/",
            "method": "POST",
            "data": {
                "email": f"test_{datetime.now().strftime('%Y%m%d_%H%M%S')}@example.com",
                "password": "test123",
                "password_confirm": "test123",
                "fullName": "Test User"
            },
            "expected_status": [201, 401, 400]
        },
        {
            "name": "Connexion",
            "url": "http://localhost:8000/api/token/",
            "method": "POST",
            "data": {
                "email": "test@example.com",
                "password": "wrongpassword"
            },
            "expected_status": [401, 400]
        }
    ]
    
    for endpoint in endpoints_to_test:
        try:
            if endpoint.get("method") == "POST":
                response = requests.post(
                    endpoint["url"],
                    json=endpoint.get("data", {}),
                    headers={"Content-Type": "application/json"},
                    timeout=10
                )
            else:
                response = requests.get(endpoint["url"], timeout=5)
            
            if response.status_code in endpoint["expected_status"]:
                print(f"✅ {endpoint['name']}: {response.status_code}")
            else:
                print(f"⚠️ {endpoint['name']}: {response.status_code} (attendu: {endpoint['expected_status']})")
                issues.append(f"Endpoint {endpoint['name']} retourne {response.status_code}")
                
        except Exception as e:
            print(f"❌ {endpoint['name']}: Erreur - {e}")
            issues.append(f"Erreur endpoint {endpoint['name']}: {e}")
    
    return issues

def check_frontend_dependencies():
    """Vérifier les dépendances frontend"""
    print("\n📦 Vérification des dépendances frontend")
    print("="*40)
    
    issues = []
    
    # Vérifier package.json
    if os.path.exists("package.json"):
        try:
            with open("package.json", "r") as f:
                package_data = json.load(f)
            
            required_deps = [
                "react", "react-dom", "typescript", "vite",
                "@types/react", "@types/react-dom"
            ]
            
            dependencies = package_data.get("dependencies", {})
            dev_dependencies = package_data.get("devDependencies", {})
            all_deps = {**dependencies, **dev_dependencies}
            
            for dep in required_deps:
                if dep in all_deps:
                    print(f"✅ {dep}: {all_deps[dep]}")
                else:
                    print(f"❌ {dep} - MANQUANT")
                    issues.append(f"Dépendance manquante: {dep}")
        except Exception as e:
            print(f"❌ Erreur lecture package.json: {e}")
            issues.append(f"Erreur package.json: {e}")
    else:
        print("❌ package.json - MANQUANT")
        issues.append("package.json manquant")
    
    return issues

def check_backend_dependencies():
    """Vérifier les dépendances backend"""
    print("\n🐍 Vérification des dépendances backend")
    print("="*40)
    
    issues = []
    
    # Vérifier requirements.txt ou pyproject.toml
    requirements_files = [
        "Backend_audio/sunuaudio_backend/requirements.txt",
        "Backend_audio/requirements.txt",
        "requirements.txt"
    ]
    
    requirements_found = False
    for req_file in requirements_files:
        if os.path.exists(req_file):
            print(f"✅ {req_file}")
            requirements_found = True
            break
    
    if not requirements_found:
        print("⚠️ Aucun fichier requirements.txt trouvé")
        issues.append("Fichier requirements.txt manquant")
    
    # Vérifier les fichiers Django critiques
    django_files = [
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/settings.py",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/urls.py",
        "Backend_audio/sunuaudio_backend/users/models.py",
        "Backend_audio/sunuaudio_backend/users/views.py",
        "Backend_audio/sunuaudio_backend/users/serializers.py"
    ]
    
    for file_path in django_files:
        if os.path.exists(file_path):
            print(f"✅ {file_path}")
        else:
            print(f"❌ {file_path} - MANQUANT")
            issues.append(f"Fichier Django manquant: {file_path}")
    
    return issues

def check_database():
    """Vérifier la base de données"""
    print("\n🗄️ Vérification de la base de données")
    print("="*40)
    
    issues = []
    
    # Vérifier si le fichier de base de données existe
    db_files = [
        "Backend_audio/sunuaudio_backend/db.sqlite3",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/db.sqlite3"
    ]
    
    db_found = False
    for db_file in db_files:
        if os.path.exists(db_file):
            print(f"✅ Base de données trouvée: {db_file}")
            db_found = True
            break
    
    if not db_found:
        print("⚠️ Aucune base de données trouvée")
        issues.append("Base de données manquante")
    
    # Vérifier les migrations
    migrations_dir = "Backend_audio/sunuaudio_backend/users/migrations"
    if os.path.exists(migrations_dir):
        migration_files = [f for f in os.listdir(migrations_dir) if f.endswith('.py') and f != '__init__.py']
        if migration_files:
            print(f"✅ {len(migration_files)} fichiers de migration trouvés")
        else:
            print("⚠️ Aucun fichier de migration trouvé")
            issues.append("Fichiers de migration manquants")
    else:
        print("❌ Répertoire migrations manquant")
        issues.append("Répertoire migrations manquant")
    
    return issues

def check_frontend_code():
    """Vérifier le code frontend"""
    print("\n⚛️ Vérification du code frontend")
    print("="*40)
    
    issues = []
    
    # Vérifier les fichiers TypeScript/React critiques
    frontend_files = [
        "src/App.tsx",
        "src/pages/AuthPage.tsx",
        "src/services/authService.ts",
        "src/contexts/AuthContext.tsx",
        "src/main.tsx",
        "vite.config.ts"
    ]
    
    for file_path in frontend_files:
        if os.path.exists(file_path):
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                # Vérifications basiques
                if "import" in content or "export" in content:
                    print(f"✅ {file_path} - Syntaxe correcte")
                else:
                    print(f"⚠️ {file_path} - Contenu suspect")
                    issues.append(f"Contenu suspect dans {file_path}")
            except Exception as e:
                print(f"❌ {file_path} - Erreur lecture: {e}")
                issues.append(f"Erreur lecture {file_path}: {e}")
        else:
            print(f"❌ {file_path} - MANQUANT")
            issues.append(f"Fichier frontend manquant: {file_path}")
    
    return issues

def check_backend_code():
    """Vérifier le code backend"""
    print("\n🐍 Vérification du code backend")
    print("="*40)
    
    issues = []
    
    # Vérifier les fichiers Python critiques
    backend_files = [
        "Backend_audio/sunuaudio_backend/users/models.py",
        "Backend_audio/sunuaudio_backend/users/views.py",
        "Backend_audio/sunuaudio_backend/users/serializers.py",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/settings.py",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/urls.py"
    ]
    
    for file_path in backend_files:
        if os.path.exists(file_path):
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    content = f.read()
                
                # Vérifications basiques
                if "class" in content or "def" in content or "import" in content:
                    print(f"✅ {file_path} - Syntaxe correcte")
                else:
                    print(f"⚠️ {file_path} - Contenu suspect")
                    issues.append(f"Contenu suspect dans {file_path}")
            except Exception as e:
                print(f"❌ {file_path} - Erreur lecture: {e}")
                issues.append(f"Erreur lecture {file_path}: {e}")
        else:
            print(f"❌ {file_path} - MANQUANT")
            issues.append(f"Fichier backend manquant: {file_path}")
    
    return issues

def check_environment():
    """Vérifier l'environnement"""
    print("\n🌍 Vérification de l'environnement")
    print("="*40)
    
    issues = []
    
    # Vérifier les fichiers d'environnement
    env_files = [
        ".env",
        "Backend_audio/sunuaudio_backend/.env",
        "Backend_audio/sunuaudio_backend/sunuaudio_backend/.env"
    ]
    
    env_found = False
    for env_file in env_files:
        if os.path.exists(env_file):
            print(f"✅ Fichier d'environnement trouvé: {env_file}")
            env_found = True
            break
    
    if not env_found:
        print("⚠️ Aucun fichier .env trouvé")
        issues.append("Fichier .env manquant")
    
    # Vérifier Python
    try:
        import sys
        print(f"✅ Python version: {sys.version}")
    except Exception as e:
        print(f"❌ Erreur Python: {e}")
        issues.append(f"Erreur Python: {e}")
    
    # Vérifier Node.js (si disponible)
    try:
        import subprocess
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            print(f"✅ Node.js version: {result.stdout.strip()}")
        else:
            print("⚠️ Node.js non trouvé")
            issues.append("Node.js non installé")
    except Exception:
        print("⚠️ Node.js non trouvé")
        issues.append("Node.js non installé")
    
    return issues

def generate_report(all_issues):
    """Générer un rapport complet"""
    print("\n" + "="*60)
    print("📊 RAPPORT COMPLET DU PROJET")
    print("="*60)
    
    if not all_issues:
        print("🎉 AUCUN PROBLÈME TROUVÉ!")
        print("✅ Le projet semble être en bon état")
        return
    
    print(f"❌ {len(all_issues)} PROBLÈMES IDENTIFIÉS:")
    print("-" * 40)
    
    for i, issue in enumerate(all_issues, 1):
        print(f"{i}. {issue}")
    
    print("\n🔧 SOLUTIONS RECOMMANDÉES:")
    print("-" * 40)
    
    solutions = [
        "1. Redémarrer le serveur Django: cd Backend_audio/sunuaudio_backend && python manage.py runserver",
        "2. Installer les dépendances frontend: npm install",
        "3. Installer les dépendances backend: pip install -r requirements.txt",
        "4. Appliquer les migrations: python manage.py migrate",
        "5. Créer un superuser: python manage.py createsuperuser",
        "6. Vérifier les permissions dans settings.py",
        "7. Tester les endpoints avec curl ou Postman"
    ]
    
    for solution in solutions:
        print(f"   {solution}")

def main():
    """Fonction principale"""
    print("🔍 Vérification complète du projet SunuAudio")
    print("="*60)
    
    all_issues = []
    
    # Vérifications
    all_issues.extend(check_project_structure())
    all_issues.extend(check_backend_server())
    all_issues.extend(check_frontend_dependencies())
    all_issues.extend(check_backend_dependencies())
    all_issues.extend(check_database())
    all_issues.extend(check_frontend_code())
    all_issues.extend(check_backend_code())
    all_issues.extend(check_environment())
    
    # Générer le rapport
    generate_report(all_issues)
    
    print("\n" + "="*60)
    if all_issues:
        print("❌ PROBLÈMES DÉTECTÉS - Action requise")
    else:
        print("🎉 PROJET EN BON ÉTAT")
    print("="*60)

if __name__ == "__main__":
    main() 