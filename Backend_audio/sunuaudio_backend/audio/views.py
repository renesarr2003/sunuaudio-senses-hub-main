from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django.db import transaction
from .models import AudioTrack, Payment, UserPurchase
from .serializers import AudioSerializer, PaymentSerializer, UserPurchaseSerializer

class AudioViewSet(viewsets.ModelViewSet):
    queryset = AudioTrack.objects.all()
    serializer_class = AudioSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_queryset(self):
        """Filtrer les audios selon le contexte"""
        queryset = AudioTrack.objects.all()
        
        # Si l'utilisateur est un artiste, montrer ses propres audios
        if self.request.user.is_authenticated and self.request.user.role == 'artist':
            if self.action == 'list' and self.request.query_params.get('my_audios'):
                queryset = queryset.filter(artist=self.request.user)
        
        return queryset.select_related('artist').order_by('-created_at')
    
    def perform_create(self, serializer):
        """Créer un audio avec l'artiste connecté"""
        serializer.save(artist=self.request.user)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def my_audios(self, request):
        """Récupérer les audios de l'artiste connecté"""
        if request.user.role != 'artist':
            return Response(
                {'error': 'Seuls les artistes peuvent accéder à cette fonctionnalité'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        audios = AudioTrack.objects.filter(artist=request.user).order_by('-created_at')
        serializer = self.get_serializer(audios, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def update_audio(self, request, pk=None):
        """Mettre à jour un audio (seulement pour l'artiste propriétaire)"""
        audio_track = self.get_object()
        
        if audio_track.artist != request.user:
            return Response(
                {'error': 'Vous n\'êtes pas autorisé à modifier cet audio'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        serializer = self.get_serializer(audio_track, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def purchase(self, request, pk=None):
        """Acheter un titre audio"""
        audio_track = self.get_object()
        user = request.user
        
        # Vérifier si l'utilisateur a déjà acheté ce titre
        if UserPurchase.objects.filter(user=user, audio_track=audio_track).exists():
            return Response(
                {'error': 'Vous avez déjà acheté ce titre'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Créer le paiement
        with transaction.atomic():
            payment = Payment.objects.create(
                user=user,
                audio_track=audio_track,
                amount=audio_track.price,
                status='completed',  # En production, ceci serait géré par un processeur de paiement
                transaction_id=f"TXN_{user.id}_{audio_track.id}_{payment.id if 'payment' in locals() else 'temp'}"
            )
            
            # Créer l'achat
            purchase = UserPurchase.objects.create(
                user=user,
                audio_track=audio_track,
                payment=payment
            )
            
            # Incrémenter le compteur d'écoutes
            audio_track.listen_count += 1
            audio_track.save()
        
        return Response({
            'message': 'Achat effectué avec succès',
            'purchase_id': purchase.id
        }, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['get'], permission_classes=[IsAuthenticated])
    def can_access(self, request, pk=None):
        """Vérifier si l'utilisateur peut accéder au contenu"""
        audio_track = self.get_object()
        user = request.user
        
        # Vérifier si c'est gratuit
        if audio_track.price == 0:
            return Response({'can_access': True, 'reason': 'free'})
        
        # Vérifier si l'utilisateur a acheté le titre
        has_purchased = UserPurchase.objects.filter(user=user, audio_track=audio_track).exists()
        
        return Response({
            'can_access': has_purchased,
            'reason': 'purchased' if has_purchased else 'not_purchased',
            'price': float(audio_track.price)
        })

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Payment.objects.filter(user=self.request.user)

class UserPurchaseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = UserPurchase.objects.all()
    serializer_class = UserPurchaseSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return UserPurchase.objects.filter(user=self.request.user)