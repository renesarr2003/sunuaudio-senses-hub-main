from django.urls import path
from .views import ArtistProfileListCreateView, ArtistProfileDetailView, ArtistRegistrationView

urlpatterns = [
    path('artists/', ArtistProfileListCreateView.as_view(), name='artist-list-create'),
    path('artists/<int:pk>/', ArtistProfileDetailView.as_view(), name='artist-detail'),
    path('artists/register/', ArtistRegistrationView.as_view(), name='artist-register'),
]
