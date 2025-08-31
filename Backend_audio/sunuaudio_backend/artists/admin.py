from django.contrib import admin
from .models import Artist

@admin.register(Artist)
class ArtistAdmin(admin.ModelAdmin):
    list_display = ('user', 'is_verified', 'revenue', 'created_at')
    search_fields = ('user__email', 'user__phone')
    list_filter = ('is_verified', 'created_at')
