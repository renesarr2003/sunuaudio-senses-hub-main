from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction
from django.utils import timezone
from .models import UserProfile

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    is_new_user = serializers.ReadOnlyField()
    
    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'role', 'is_verified', 'full_name', 'is_new_user', 'date_registered']

class UserProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    avatar_url = serializers.ReadOnlyField(source='get_avatar_url')
    
    class Meta:
        model = UserProfile
        fields = ['user', 'avatar', 'avatar_url', 'bio', 'preferences', 'birth_date', 'location', 'website', 'social_media', 'favorite_genres']

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    fullName = serializers.CharField(source='username', required=False)
    phone = serializers.CharField(required=False, allow_blank=True)
    
    class Meta:
        model = User
        fields = ['email', 'password', 'password_confirm', 'fullName', 'phone', 'role']
    
    def validate_email(self, value):
        """
        Vérifie que l'email n'est pas déjà enregistré.
        """
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Un utilisateur avec cet email existe déjà.")
        return value
    
    def validate(self, attrs):
        """
        Validation personnalisée pour vérifier que les mots de passe correspondent.
        """
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Les mots de passe ne correspondent pas.")
        return attrs
    
    def create(self, validated_data):
        """
        Crée un nouvel utilisateur avec son profil dans une transaction atomique.
        """
        # Extraire les champs personnalisés
        full_name = validated_data.pop('fullName', '')
        phone = validated_data.pop('phone', '')
        password_confirm = validated_data.pop('password_confirm', '')
        role = validated_data.get('role', 'user')
        
        # Log pour debug
        import logging
        logger = logging.getLogger(__name__)
        logger.info(f"Création d'utilisateur avec email: {validated_data.get('email')}")
        logger.info(f"Rôle demandé: {role}")
        logger.info(f"Mot de passe fourni: {'Oui' if validated_data.get('password') else 'Non'}")
        
        # Récupérer l'IP de l'utilisateur si disponible
        request = self.context.get('request')
        registration_ip = None
        if request:
            x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
            if x_forwarded_for:
                registration_ip = x_forwarded_for.split(',')[0]
            else:
                registration_ip = request.META.get('REMOTE_ADDR')
        
        try:
            with transaction.atomic():
                # Créer l'utilisateur avec les champs de base d'abord
                user = User.objects.create_user(
                    email=validated_data['email'],
                    username=full_name or validated_data['email'],
                    password=validated_data['password']
                )
                
                # Mettre à jour les champs supplémentaires
                user.role = role
                user.phone = phone
                user.registration_ip = registration_ip
                user.date_registered = timezone.now()
                user.save()
                
                logger.info(f"Utilisateur créé avec succès: {user.email} (ID: {user.id}, Rôle: {user.role})")
                logger.info(f"Mot de passe défini: {'Oui' if user.password else 'Non'}")
                logger.info(f"Hash du mot de passe: {user.password[:50]}...")
                
                # Créer automatiquement le profil utilisateur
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
                
                # Si c'est un artiste, créer automatiquement le profil artiste
                if role == 'artist':
                    try:
                        from artists.models import Artist
                        Artist.objects.create(
                            user=user,
                            biography="",
                            social_media={},
                            is_verified=False
                        )
                        logger.info(f"Profil artiste créé automatiquement pour: {user.email}")
                    except Exception as e:
                        logger.error(f"Erreur lors de la création du profil artiste: {e}")
                        # Ne pas faire échouer l'inscription si le profil artiste échoue
                
                return user
                
        except IntegrityError as e:
            if 'email' in str(e):
                raise serializers.ValidationError("Un utilisateur avec cet email existe déjà.")
            raise serializers.ValidationError("Erreur lors de la création de l'utilisateur.")
        except Exception as e:
            raise serializers.ValidationError(f"Erreur lors de l'enregistrement: {str(e)}")

class UserProfileUpdateSerializer(serializers.ModelSerializer):
    """
    Serializer pour mettre à jour le profil utilisateur
    """
    class Meta:
        model = UserProfile
        fields = ['avatar', 'bio', 'birth_date', 'location', 'website', 'social_media', 'favorite_genres']
    
    def update(self, instance, validated_data):
        """
        Met à jour le profil utilisateur
        """
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance