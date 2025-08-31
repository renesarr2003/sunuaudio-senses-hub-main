from rest_framework import serializers
from .models import Artist
from users.models import User

class ArtistProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artist
        fields = '__all__'

class ArtistRegistrationSerializer(serializers.Serializer):
    """
    Sérialiseur pour l'inscription d'artiste
    """
    # Champs utilisateur
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)
    password_confirm = serializers.CharField(write_only=True)
    username = serializers.CharField(required=False)
    phone = serializers.CharField(required=False, allow_blank=True)
    
    # Champs artiste
    biography = serializers.CharField(required=False, allow_blank=True)
    social_media = serializers.JSONField(required=False, default=dict)
    
    def validate_email(self, value):
        """Vérifie que l'email n'est pas déjà enregistré"""
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Un utilisateur avec cet email existe déjà.")
        return value
    
    def validate(self, attrs):
        """Validation personnalisée"""
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Les mots de passe ne correspondent pas.")
        return attrs
    
    def to_representation(self, instance):
        """Structure la réponse"""
        return {
            'user': {
                'email': instance.get('email'),
                'username': instance.get('username'),
                'phone': instance.get('phone', ''),
                'role': 'artist'
            },
            'artist': {
                'biography': instance.get('biography', ''),
                'social_media': instance.get('social_media', {})
            }
        }
