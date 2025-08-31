from rest_framework import serializers
from .models import AudioTrack, Payment, UserPurchase
from users.serializers import UserSerializer

class AudioSerializer(serializers.ModelSerializer):
    artist = UserSerializer(read_only=True)
    is_purchased = serializers.SerializerMethodField()
    
    class Meta:
        model = AudioTrack
        fields = ['id', 'title', 'artist', 'audio_file', 'artist_image', 'is_premium', 'price', 'description', 
                 'duration', 'genre', 'tags', 'license', 'listen_count', 'created_at', 'updated_at', 'is_purchased']
    
    def get_is_purchased(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return UserPurchase.objects.filter(user=request.user, audio_track=obj).exists()
        return False
    
    def create(self, validated_data):
        """Créer un audio avec l'artiste connecté"""
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            validated_data['artist'] = request.user
        return super().create(validated_data)

class PaymentSerializer(serializers.ModelSerializer):
    audio_track = AudioSerializer(read_only=True)
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Payment
        fields = ['id', 'user', 'audio_track', 'amount', 'status', 'payment_method', 
                 'transaction_id', 'created_at', 'updated_at']

class UserPurchaseSerializer(serializers.ModelSerializer):
    audio_track = AudioSerializer(read_only=True)
    payment = PaymentSerializer(read_only=True)
    
    class Meta:
        model = UserPurchase
        fields = ['id', 'audio_track', 'payment', 'purchased_at']