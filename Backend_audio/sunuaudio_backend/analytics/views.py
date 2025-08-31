from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Sum, Count, Avg
from django.utils import timezone
from datetime import timedelta
from .models import AudioPlay
from .serializers import AudioPlaySerializer
from audio.models import AudioTrack, Payment
from users.models import User

class AudioPlayListCreateView(generics.ListCreateAPIView):
    queryset = AudioPlay.objects.all()
    serializer_class = AudioPlaySerializer
    permission_classes = [permissions.IsAuthenticated]

class AudioPlayDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = AudioPlay.objects.all()
    serializer_class = AudioPlaySerializer
    permission_classes = [permissions.IsAuthenticated]

class ArtistAnalyticsView(APIView):
    """Vue pour les analytics des artistes"""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if request.user.role != 'artist':
            return Response(
                {'error': 'Seuls les artistes peuvent accéder aux analytics'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Période de temps (par défaut: 30 jours)
        days = int(request.query_params.get('days', 30))
        end_date = timezone.now()
        start_date = end_date - timedelta(days=days)
        
        # Audios de l'artiste
        artist_audios = AudioTrack.objects.filter(artist=request.user)
        
        # Statistiques des écoutes
        plays = AudioPlay.objects.filter(
            audio__artist=request.user,
            played_at__range=[start_date, end_date]
        )
        
        # Statistiques des revenus
        payments = Payment.objects.filter(
            audio_track__artist=request.user,
            status='completed',
            created_at__range=[start_date, end_date]
        )
        
        # Calculs
        total_plays = plays.count()
        total_revenue = payments.aggregate(total=Sum('amount'))['total'] or 0
        total_audios = artist_audios.count()
        avg_plays_per_audio = plays.values('audio').distinct().count() / total_audios if total_audios > 0 else 0
        
        # Top audios
        top_audios = artist_audios.annotate(
            play_count=Count('audioplay')
        ).order_by('-play_count')[:5]
        
        analytics_data = {
            'period': {
                'start_date': start_date,
                'end_date': end_date,
                'days': days
            },
            'overview': {
                'total_plays': total_plays,
                'total_revenue': float(total_revenue),
                'total_audios': total_audios,
                'avg_plays_per_audio': round(avg_plays_per_audio, 2)
            },
            'top_audios': [
                {
                    'id': audio.id,
                    'title': audio.title,
                    'play_count': audio.play_count,
                    'revenue': float(Payment.objects.filter(
                        audio_track=audio, 
                        status='completed'
                    ).aggregate(total=Sum('amount'))['total'] or 0)
                }
                for audio in top_audios
            ],
            'daily_stats': self._get_daily_stats(plays, payments, start_date, end_date)
        }
        
        return Response(analytics_data)
    
    def _get_daily_stats(self, plays, payments, start_date, end_date):
        """Générer les statistiques quotidiennes"""
        daily_stats = []
        current_date = start_date.date()
        
        while current_date <= end_date.date():
            day_plays = plays.filter(played_at__date=current_date).count()
            day_revenue = payments.filter(created_at__date=current_date).aggregate(
                total=Sum('amount')
            )['total'] or 0
            
            daily_stats.append({
                'date': current_date.isoformat(),
                'plays': day_plays,
                'revenue': float(day_revenue)
            })
            
            current_date += timedelta(days=1)
        
        return daily_stats

class ArtistRevenueView(APIView):
    """Vue pour les revenus des artistes"""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if request.user.role != 'artist':
            return Response(
                {'error': 'Seuls les artistes peuvent accéder aux revenus'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Tous les paiements de l'artiste
        payments = Payment.objects.filter(
            audio_track__artist=request.user,
            status='completed'
        ).select_related('audio_track', 'user')
        
        # Statistiques générales
        total_revenue = payments.aggregate(total=Sum('amount'))['total'] or 0
        total_sales = payments.count()
        
        # Revenus par mois
        monthly_revenue = payments.extra(
            select={'month': "EXTRACT(month FROM created_at)"}
        ).values('month').annotate(
            revenue=Sum('amount'),
            sales=Count('id')
        ).order_by('month')
        
        # Derniers paiements
        recent_payments = payments.order_by('-created_at')[:10]
        
        revenue_data = {
            'total_revenue': float(total_revenue),
            'total_sales': total_sales,
            'monthly_revenue': [
                {
                    'month': item['month'],
                    'revenue': float(item['revenue']),
                    'sales': item['sales']
                }
                for item in monthly_revenue
            ],
            'recent_payments': [
                {
                    'id': payment.id,
                    'audio_title': payment.audio_track.title,
                    'amount': float(payment.amount),
                    'buyer': payment.user.email,
                    'date': payment.created_at.isoformat()
                }
                for payment in recent_payments
            ]
        }
        
        return Response(revenue_data)
