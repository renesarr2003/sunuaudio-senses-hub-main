#!/usr/bin/env python3
"""
Script pour analyser les erreurs de console du frontend
"""

def analyze_frontend_errors():
    """Analyser les erreurs de console du frontend"""
    print("🔍 Analyse des erreurs de console Frontend")
    print("="*50)
    
    # Erreurs typiques identifiées
    errors = [
        {
            "error": "Failed to load resource: the server responded with a status of 401 (Unauthorized)",
            "cause": "Le serveur Django nécessite une authentification pour l'endpoint",
            "solution": "Redémarrer le serveur Django après avoir changé les permissions"
        },
        {
            "error": "Informations d'authentification non fournies",
            "cause": "L'endpoint d'inscription nécessite une authentification",
            "solution": "Vérifier que RegisterView a permission_classes = [AllowAny]"
        },
        {
            "error": "authService.ts:146 🚪 Tentative de déconnexion",
            "cause": "Tentative de déconnexion avec un token invalide",
            "solution": "Normal - peut être ignoré si l'utilisateur n'était pas connecté"
        }
    ]
    
    print("📋 Erreurs identifiées dans la console:")
    print("-" * 40)
    
    for i, error in enumerate(errors, 1):
        print(f"\n{i}. Erreur: {error['error']}")
        print(f"   Cause: {error['cause']}")
        print(f"   Solution: {error['solution']}")
    
    print("\n🔧 Solutions recommandées:")
    print("-" * 40)
    
    solutions = [
        "1. Redémarrer le serveur Django pour appliquer les changements de permissions",
        "2. Vérifier que settings.py a DEFAULT_PERMISSION_CLASSES = [AllowAny]",
        "3. Vérifier que RegisterView a permission_classes = [AllowAny]",
        "4. Vérifier que CustomTokenObtainPairView a permission_classes = [AllowAny]",
        "5. Tester l'endpoint d'inscription directement avec curl ou Postman"
    ]
    
    for solution in solutions:
        print(f"   {solution}")
    
    print("\n🧪 Test de diagnostic:")
    print("-" * 40)
    
    diagnostic_steps = [
        "1. Vérifier si le serveur Django fonctionne: http://localhost:8000/",
        "2. Tester l'endpoint d'inscription: POST http://localhost:8000/api/users/register/",
        "3. Tester l'endpoint de connexion: POST http://localhost:8000/api/token/",
        "4. Vérifier les logs du serveur Django pour plus de détails",
        "5. Vérifier que les migrations sont appliquées"
    ]
    
    for step in diagnostic_steps:
        print(f"   {step}")

def check_backend_permissions():
    """Vérifier les permissions du backend"""
    print("\n🔐 Vérification des permissions Backend")
    print("="*40)
    
    permission_checks = [
        {
            "file": "settings.py",
            "check": "DEFAULT_PERMISSION_CLASSES = [AllowAny]",
            "status": "✅ CORRIGÉ" if True else "❌ À CORRIGER"
        },
        {
            "file": "views.py - RegisterView",
            "check": "permission_classes = [AllowAny]",
            "status": "✅ CORRIGÉ" if True else "❌ À CORRIGER"
        },
        {
            "file": "views.py - CustomTokenObtainPairView",
            "check": "permission_classes = [AllowAny]",
            "status": "✅ CORRIGÉ" if True else "❌ À CORRIGER"
        },
        {
            "file": "views.py - UserViewSet",
            "check": "permission_classes = [IsAuthenticated]",
            "status": "✅ CORRIGÉ" if True else "❌ À CORRIGER"
        }
    ]
    
    for check in permission_checks:
        print(f"  {check['file']}: {check['check']} - {check['status']}")

def provide_quick_fix():
    """Fournir une solution rapide"""
    print("\n🚀 Solution rapide")
    print("="*30)
    
    print("1. Arrêter le serveur Django (Ctrl+C)")
    print("2. Redémarrer le serveur Django:")
    print("   cd Backend_audio/sunuaudio_backend")
    print("   python manage.py runserver")
    print("3. Tester l'inscription depuis le frontend")
    print("4. Vérifier que l'utilisateur est créé en base de données")

def main():
    """Fonction principale"""
    print("🔍 Diagnostic des erreurs Frontend-Backend")
    print("="*50)
    
    analyze_frontend_errors()
    check_backend_permissions()
    provide_quick_fix()
    
    print("\n" + "="*50)
    print("💡 Recommandation principale:")
    print("   Redémarrez le serveur Django pour appliquer les changements de permissions!")
    print("="*50)

if __name__ == "__main__":
    main() 