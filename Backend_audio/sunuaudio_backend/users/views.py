from rest_framework import status, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.db import transaction
from django.utils import timezone
import logging



from .models import User, UserProfile
from .serializers import (
    UserSerializer, 
    UserProfileSerializer, 
    RegisterSerializer,
    UserProfileUpdateSerializer
)

logger = logging.getLogger(__name__)

from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.authentication import SessionAuthentication, BasicAuthentication

class CustomTokenObtainPairView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = [SessionAuthentication, BasicAuthentication]  # Authentification de base Django
    
    def post(self, request):
        try:
            email = request.data.get('username') or request.data.get('email')  # Accepte username ou email
            password = request.data.get('password')
            
            logger.info(f"Tentative de connexion pour: {email}")
            
            if not email or not password:
                logger.warning("Email ou mot de passe manquant")
                return Response({
                    'error': 'Email et mot de passe requis'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Utiliser authenticate() de Django
            user = authenticate(username=email, password=password)
            
            if not user:
                logger.warning(f"Authentification échouée pour: {email}")
                return Response({
                    'error': 'Email ou mot de passe incorrect'
                }, status=status.HTTP_401_UNAUTHORIZED)
            
            logger.info(f"Authentification réussie pour: {user.email} (ID: {user.id})")
            
            # Mettre à jour last_login
            user.last_login = timezone.now()
            user.save()
            
            # Générer les tokens
            refresh = RefreshToken.for_user(user)
            
            return Response({
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'user': {
                    'id': user.id,
                    'email': user.email,
                    'fullName': user.full_name,
                    'phone': user.phone or '',
                    'is_new_user': user.is_new_user,
                    'role': user.role
                }
            })
        except Exception as e:
            logger.error(f"Erreur lors de la connexion: {e}")
            return Response({
                'error': 'Erreur lors de la connexion'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            
class RegisterView(APIView):
    """
    Vue pour l'inscription des utilisateurs avec création automatique du profil
    """
    permission_classes = [AllowAny]
    authentication_classes = []  # Pas d'authentification pour les endpoints publics
    
    def post(self, request):
        try:
            logger.info(f"Tentative d'inscription avec les données: {request.data}")
            
            # Ajouter le contexte de la requête au serializer
            serializer = RegisterSerializer(data=request.data, context={'request': request})
            
            if serializer.is_valid():
                # Créer l'utilisateur et son profil dans une transaction atomique
                with transaction.atomic():
                    user = serializer.save()
                    
                    # Vérifier que le profil a été créé automatiquement
                    try:
                        user_profile = UserProfile.objects.get(user=user)
                        logger.info(f"Profil utilisateur créé automatiquement pour: {user.email}")
                    except UserProfile.DoesNotExist:
                        # Créer le profil si il n'existe pas (fallback)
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
                        logger.info(f"Profil utilisateur créé en fallback pour: {user.email}")
                    
                    # Générer les tokens JWT
                    refresh = RefreshToken.for_user(user)
                    
                    # Préparer la réponse
                    response_data = {
                        'user': {
                            'id': user.id,
                            'email': user.email,
                            'fullName': user.full_name,
                            'phone': user.phone or '',
                            'role': user.role,
                            'is_new_user': user.is_new_user,
                            'date_registered': user.date_registered
                        },
                        'access': str(refresh.access_token),
                        'refresh': str(refresh)
                    }
                    
                    logger.info(f"Utilisateur créé avec succès: {user.email} (ID: {user.id})")
                    
                    return Response(response_data, status=status.HTTP_201_CREATED)
            else:
                logger.warning(f"Erreur de validation lors de l'inscription: {serializer.errors}")
                return Response({
                    'error': 'Données invalides',
                    'details': serializer.errors
                }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            logger.error(f"Erreur lors de l'inscription: {e}")
            return Response({
                'error': 'Erreur lors de l\'inscription',
                'message': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser

class UserViewSet(viewsets.ModelViewSet):
    """
    ViewSet pour la gestion des utilisateurs
    - Seuls les admins peuvent lister tous les utilisateurs
    - Les utilisateurs authentifiés peuvent voir leur propre profil
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        """
        Définit les permissions selon l'action :
        - 'list' : Seuls les admins peuvent voir la liste des utilisateurs
        - 'retrieve' : Les admins peuvent voir tous les profils, les utilisateurs seulement le leur
        - 'create' : Pas d'action create via ce ViewSet (utiliser RegisterView)
        - Autres actions : Authentification requise
        """
        if self.action == 'list':
            return [IsAdminUser()]
        elif self.action == 'retrieve':
            return [IsAuthenticated()]
        elif self.action == 'create':
            return [AllowAny()]  # Rediriger vers RegisterView
        return [IsAuthenticated()]
    
    def get_queryset(self):
        """
        Filtre les utilisateurs selon les permissions :
        - Admins : voient tous les utilisateurs
        - Utilisateurs normaux : voient seulement leur propre profil
        """
        if self.request.user.is_staff or self.request.user.role == 'admin':
            return User.objects.all()
        else:
            return User.objects.filter(id=self.request.user.id)
    
    def list(self, request, *args, **kwargs):
        """
        Liste des utilisateurs avec pagination (admin seulement)
        """
        # Vérification supplémentaire pour les admins
        if not (request.user.is_staff or request.user.role == 'admin'):
            return Response(
                {'error': 'Accès non autorisé. Seuls les administrateurs peuvent voir la liste des utilisateurs.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

class UserProfileViewSet(viewsets.ModelViewSet):
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]  # Ajouté explicitement
    
    def get_serializer_class(self):
        if self.action in ['update', 'partial_update']:
            return UserProfileUpdateSerializer
        return UserProfileSerializer
    
    def get_queryset(self):
        """Retourne seulement le profil de l'utilisateur connecté"""
        return UserProfile.objects.filter(user=self.request.user)

class LogoutView(APIView):
    """
    Vue pour la déconnexion avec blacklist du refresh token
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        try:
            # Récupérer le refresh token depuis le body de la requête
            refresh_token = request.data.get('refresh')
            
            if refresh_token:
                try:
                    # Blacklister le refresh token
                    token = RefreshToken(refresh_token)
                    token.blacklist()
                    logger.info(f"Refresh token blacklisté pour l'utilisateur: {request.user.email}")
                except Exception as e:
                    logger.warning(f"Erreur lors du blacklist du token: {e}")
                    # Continuer même si le blacklist échoue
            
            logger.info(f"Utilisateur déconnecté: {request.user.email}")
            return Response({
                'message': 'Déconnexion réussie',
                'token_blacklisted': bool(refresh_token)
            }, status=status.HTTP_200_OK)
        except Exception as e:
            logger.error(f"Erreur lors de la déconnexion: {e}")
            return Response({
                'error': 'Erreur lors de la déconnexion',
                'message': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class UserStatsView(APIView):
    """Vue pour obtenir les statistiques des utilisateurs"""
    permission_classes = [IsAuthenticated]  # Ajouté explicitement
    
    def get(self, request):
        try:
            total_users = User.objects.count()
            today = timezone.now().date()
            new_users_today = User.objects.filter(date_registered__date=today).count()
            active_users = User.objects.filter(is_active_account=True).count()
            
            return Response({
                'total_users': total_users,
                'new_users_today': new_users_today,
                'active_users': active_users
            })
        except Exception as e:
            logger.error(f"Erreur lors de la récupération des stats: {e}")
            return Response({
                'error': 'Erreur lors de la récupération des statistiques'
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
