from rest_framework import serializers
from .models import AudioPlay

class AudioPlaySerializer(serializers.ModelSerializer):
    class Meta:
        model = AudioPlay
        fields = '__all__'
