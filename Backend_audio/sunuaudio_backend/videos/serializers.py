from rest_framework import serializers
from .models import VideoTrack, VideoPurchase
from users.serializers import UserSerializer

class VideoSerializer(serializers.ModelSerializer):
    artist = UserSerializer(read_only=True)
    is_purchased = serializers.SerializerMethodField()
    
    class Meta:
        model = VideoTrack
        fields = ['id', 'title', 'artist', 'video_file', 'thumbnail', 'is_premium', 'price', 
                 'description', 'duration', 'genre', 'tags', 'license', 'view_count', 
                 'resolution', 'file_size', 'created_at', 'updated_at', 'is_purchased']
    
    def get_is_purchased(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return VideoPurchase.objects.filter(user=request.user, video_track=obj).exists()
        return False
    
    def create(self, validated_data):
        """Créer une vidéo avec l'artiste connecté"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['artist'] = request.user
        return super().create(validated_data)

class VideoPurchaseSerializer(serializers.ModelSerializer):
    video_track = VideoSerializer(read_only=True)
    payment = serializers.SerializerMethodField()
    
    class Meta:
        model = VideoPurchase
        fields = ['id', 'video_track', 'payment', 'purchased_at']
    
    def get_payment(self, obj):
        if obj.payment:
            return {
                'id': obj.payment.id,
                'amount': obj.payment.amount,
                'status': obj.payment.status,
                'created_at': obj.payment.created_at
            }
        return None
