from django.contrib import admin
from .models import AudioTrack

@admin.register(AudioTrack)
class AudioAdmin(admin.ModelAdmin):
    list_display = ('title', 'artist', 'audio_file', 'is_premium', 'created_at')
    list_filter = ('is_premium', 'created_at')
    search_fields = ('title', 'artist__username', 'tags')
