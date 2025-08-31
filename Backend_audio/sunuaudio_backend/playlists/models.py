from django.db import models
from django.utils.translation import gettext_lazy as _
from users.models import User
from audio.models import AudioTrack

class Playlist(models.Model):
    VISIBILITY_CHOICES = (
        ('public', 'Public'),
        ('private', 'Private'),
    )
    
    title = models.CharField(max_length=200)
    creator = models.ForeignKey(User, on_delete=models.CASCADE, related_name='playlists')
    audios = models.ManyToManyField(AudioTrack, related_name='playlists')
    visibility = models.CharField(max_length=20, choices=VISIBILITY_CHOICES, default='private')
    collaborators = models.ManyToManyField(User, related_name='collaborated_playlists', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.title} by {self.creator.email}"