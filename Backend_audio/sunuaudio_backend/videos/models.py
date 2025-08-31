from django.db import models
from users.models import User

class VideoTrack(models.Model):
    title = models.CharField(max_length=255)
    artist = models.ForeignKey(User, on_delete=models.CASCADE)
    video_file = models.FileField(upload_to='videos/')
    thumbnail = models.ImageField(upload_to='thumbnails/', blank=True, null=True)
    is_premium = models.BooleanField(default=False)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    description = models.TextField(blank=True)
    duration = models.IntegerField(default=0)  # en secondes
    genre = models.CharField(max_length=100, blank=True)
    tags = models.JSONField(default=list)
    license = models.CharField(max_length=100, default='standard')
    view_count = models.IntegerField(default=0)
    resolution = models.CharField(max_length=20, default='720p')  # 480p, 720p, 1080p, 4K
    file_size = models.BigIntegerField(default=0)  # en bytes
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class VideoPurchase(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='video_purchases')
    video_track = models.ForeignKey(VideoTrack, on_delete=models.CASCADE, related_name='purchases')
    payment = models.OneToOneField('audio.Payment', on_delete=models.CASCADE, related_name='video_purchase')
    purchased_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['user', 'video_track']
    
    def __str__(self):
        return f"{self.user.email} acheté {self.video_track.title}"
