from django.contrib import admin
from .models import AudioPlay

@admin.register(AudioPlay)
class AudioPlayAdmin(admin.ModelAdmin):
    list_display = ('audio', 'user', 'played_at', 'duration_seconds')
    search_fields = ('audio__title', 'user__email')
    list_filter = ('played_at',)
