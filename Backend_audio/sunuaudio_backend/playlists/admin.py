from django.contrib import admin
from .models import Playlist

@admin.register(Playlist)
class PlaylistAdmin(admin.ModelAdmin):
    list_display = ('title', 'creator', 'visibility', 'created_at')
    list_filter = ('visibility', 'created_at')
    search_fields = ('name', 'owner__username')
