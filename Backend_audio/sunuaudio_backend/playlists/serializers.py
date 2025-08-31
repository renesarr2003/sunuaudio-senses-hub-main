from rest_framework import serializers
from .models import Playlist
from audio.serializers import AudioSerializer

class PlaylistSerializer(serializers.ModelSerializer):
    audios = AudioSerializer(many=True, read_only=True)

    class Meta:
        model = Playlist
        fields = '__all__'
