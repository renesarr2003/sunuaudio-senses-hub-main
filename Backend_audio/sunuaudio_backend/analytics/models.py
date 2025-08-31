from django.db import models
from users.models import User
from audio.models import AudioTrack
from django.utils.timezone import now


class AudioPlay(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    audio = models.ForeignKey(AudioTrack, on_delete=models.CASCADE)
    played_at = models.DateTimeField(default=now)
    duration_seconds = models.IntegerField(help_text="Durée d'écoute en secondes", default=0)

    def __str__(self):
        return f"{self.audio.title} joué par {self.user} le {self.played_at.strftime('%Y-%m-%d')}"
