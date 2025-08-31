from django.db import models
from django.utils.translation import gettext_lazy as _
from users.models import User

class Event(models.Model):
    title = models.CharField(max_length=200)
    organizer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='events', limit_choices_to={'role': 'artist'})
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    description = models.TextField()
    is_recorded = models.BooleanField(default=False)
    recording_url = models.URLField(blank=True, null=True)
    
    def __str__(self):
        return self.title