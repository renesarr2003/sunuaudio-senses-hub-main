from django.contrib import admin
from .models import Event

@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = ('title', 'organizer', 'start_time', 'end_time', 'is_recorded')
    list_filter = ('is_recorded', 'start_time')
    search_fields = ('title', 'organizer__username')
