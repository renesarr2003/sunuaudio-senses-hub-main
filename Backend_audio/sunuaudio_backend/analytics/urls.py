from django.urls import path
from .views import (
    AudioPlayListCreateView, 
    AudioPlayDetailView, 
    ArtistAnalyticsView, 
    ArtistRevenueView
)

urlpatterns = [
    path('', AudioPlayListCreateView.as_view(), name='play-list-create'),
    path('<int:pk>/', AudioPlayDetailView.as_view(), name='play-detail'),
    path('artist/analytics/', ArtistAnalyticsView.as_view(), name='artist-analytics'),
    path('artist/revenue/', ArtistRevenueView.as_view(), name='artist-revenue'),
]
