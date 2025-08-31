from django.db import models
from django.utils.translation import gettext_lazy as _
from users.models import User


class Artist(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='artist_profile',
        limit_choices_to={'role': 'artist'}
    )
    biography = models.TextField(_("Biographie"))
    social_media = models.JSONField(_("Réseaux sociaux"), default=dict)
    followers = models.ManyToManyField(
        User,
        related_name='followed_artists',
        blank=True
    )
    is_verified = models.BooleanField(_("Vérifié"), default=False)
    revenue = models.DecimalField(
        _("Revenus générés"),
        max_digits=10,
        decimal_places=2,
        default=0.00
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Artiste : {self.user.email or self.user.phone}"

    class Meta:
        verbose_name = _("Artiste")
        verbose_name_plural = _("Artistes")
