from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django.db import transaction
from .models import VideoTrack, VideoPurchase
from .serializers import VideoSerializer, VideoPurchaseSerializer
from audio.models import Payment

class VideoViewSet(viewsets.ModelViewSet):
    queryset = VideoTrack.objects.all()
    serializer_class = VideoSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_permissions(self):
        """Définir les permissions selon l'action"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            permission_classes = [IsAuthenticated]
        else:
            permission_classes = [IsAuthenticatedOrReadOnly]
        return [permission() for permission in permission_classes]
    
    def get_queryset(self):
        """Filtrer les vidéos selon le contexte"""
        queryset = VideoTrack.objects.all()
        
        # Si l'utilisateur est un artiste, montrer ses propres vidéos
        if self.request.user.is_authenticated and self.request.user.role == 'artist':
            if self.action == 'list' and self.request.query_params.get('my_videos'):
                queryset = queryset.filter(artist=self.request.user)
        
        return queryset.select_related('artist').order_by('-created_at')
    
    def perform_create(self, serializer):
        """Créer une vidéo avec l'artiste connecté"""
        serializer.save(artist=self.request.user)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_videos(self, request):
        """Récupérer les vidéos de l'artiste connecté"""
        if request.user.role != 'artist':
            return Response(
                {'error': 'Seuls les artistes peuvent accéder à cette fonctionnalité'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        videos = VideoTrack.objects.filter(artist=request.user).order_by('-created_at')
        serializer = self.get_serializer(videos, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_video(self, request, pk=None):
        """Mettre à jour une vidéo (seulement pour l'artiste propriétaire)"""
        video_track = self.get_object()
        
        if video_track.artist != request.user:
            return Response(
                {'error': 'Vous n\'êtes pas autorisé à modifier cette vidéo'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        serializer = self.get_serializer(video_track, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def purchase(self, request, pk=None):
        """Acheter une vidéo"""
        video_track = self.get_object()
        user = request.user
        
        # Vérifier si l'utilisateur a déjà acheté cette vidéo
        if VideoPurchase.objects.filter(user=user, video_track=video_track).exists():
            return Response(
                {'error': 'Vous avez déjà acheté cette vidéo'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Créer le paiement
        with transaction.atomic():
            payment = Payment.objects.create(
                user=user,
                audio_track=None,  # Pas d'audio pour les vidéos
                amount=video_track.price,
                status='completed',
                transaction_id=f"VIDEO_TXN_{user.id}_{video_track.id}_{payment.id if 'payment' in locals() else 'temp'}"
            )
            
            # Créer l'achat
            purchase = VideoPurchase.objects.create(
                user=user,
                video_track=video_track,
                payment=payment
            )
            
            # Incrémenter le compteur de vues
            video_track.view_count += 1
            video_track.save()
        
        return Response({
            'message': 'Achat effectué avec succès',
            'purchase_id': purchase.id
        }, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['get'], permission_classes=[IsAuthenticated])
    def can_access(self, request, pk=None):
        """Vérifier si l'utilisateur peut accéder au contenu vidéo"""
        video_track = self.get_object()
        user = request.user
        
        # Vérifier si c'est gratuit
        if video_track.price == 0:
            return Response({'can_access': True, 'reason': 'free'})
        
        # Vérifier si l'utilisateur a acheté la vidéo
        has_purchased = VideoPurchase.objects.filter(user=user, video_track=video_track).exists()
        
        return Response({
            'can_access': has_purchased,
            'reason': 'purchased' if has_purchased else 'not_purchased',
            'price': float(video_track.price)
        })
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def record_view(self, request, pk=None):
        """Enregistrer une vue de la vidéo"""
        video_track = self.get_object()
        video_track.view_count += 1
        video_track.save()
        return Response({'message': 'Vue enregistrée'})

class VideoPurchaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = VideoPurchase.objects.all()
    serializer_class = VideoPurchaseSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return VideoPurchase.objects.filter(user=self.request.user)
