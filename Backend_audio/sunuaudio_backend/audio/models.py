from django.db import models
from users.models import User

class AudioTrack(models.Model):
    title = models.CharField(max_length=255)
    artist = models.ForeignKey(User, on_delete=models.CASCADE)
    audio_file = models.FileField(upload_to='audios/')
    artist_image = models.ImageField(upload_to='artist_images/', blank=True, null=True)
    is_premium = models.BooleanField(default=False)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    description = models.TextField(blank=True)
    duration = models.IntegerField(default=0)  # en secondes
    genre = models.CharField(max_length=100, blank=True)
    tags = models.JSONField(default=list)
    license = models.CharField(max_length=100, default='standard')
    listen_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class Payment(models.Model):
    PAYMENT_STATUS_CHOICES = (
        ('pending', 'En attente'),
        ('completed', 'Complété'),
        ('failed', 'Échoué'),
        ('refunded', 'Remboursé'),
    )
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payments')
    audio_track = models.ForeignKey(AudioTrack, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS_CHOICES, default='pending')
    payment_method = models.CharField(max_length=50, default='card')
    transaction_id = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.email} - {self.audio_track.title} - {self.amount}"

class UserPurchase(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='purchases')
    audio_track = models.ForeignKey(AudioTrack, on_delete=models.CASCADE, related_name='purchases')
    payment = models.OneToOneField(Payment, on_delete=models.CASCADE, related_name='purchase')
    purchased_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['user', 'audio_track']
    
    def __str__(self):
        return f"{self.user.email} acheté {self.audio_track.title}"
