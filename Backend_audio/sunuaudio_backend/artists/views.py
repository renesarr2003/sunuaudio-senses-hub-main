from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db import transaction
from .models import Artist
from .serializers import ArtistProfileSerializer, ArtistRegistrationSerializer
from users.models import User

class ArtistProfileListCreateView(generics.ListCreateAPIView):
    queryset = Artist.objects.all()
    serializer_class = ArtistProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

class ArtistProfileDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Artist.objects.all()
    serializer_class = ArtistProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

class ArtistRegistrationView(APIView):
    """
    Vue spécifique pour l'inscription d'artiste
    """
    permission_classes = [permissions.AllowAny]
    
    def post(self, request):
        try:
            serializer = ArtistRegistrationSerializer(data=request.data)
            if serializer.is_valid():
                with transaction.atomic():
                    # Créer l'utilisateur avec le rôle artist
                    validated_data = serializer.validated_data
                    
                    # Créer l'utilisateur
                    user = User.objects.create_user(
                        email=validated_data['email'],
                        username=validated_data.get('username', validated_data['email']),
                        password=validated_data['password'],
                        role='artist',
                        phone=validated_data.get('phone', '')
                    )
                    
                    # Créer le profil artiste
                    artist = Artist.objects.create(
                        user=user,
                        biography=validated_data.get('biography', ''),
                        social_media=validated_data.get('social_media', {}),
                        is_verified=False
                    )
                    
                    return Response({
                        'message': 'Artiste créé avec succès',
                        'user_id': user.id,
                        'artist_id': artist.id,
                        'email': user.email,
                        'role': user.role
                    }, status=status.HTTP_201_CREATED)
            else:
                return Response({
                    'error': 'Données invalides',
                    'details': serializer.errors
                }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({
                'error': 'Erreur lors de la création de l\'artiste',
                'message': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
