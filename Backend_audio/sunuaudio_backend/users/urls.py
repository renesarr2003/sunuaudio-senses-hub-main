from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, UserProfileViewSet, UserStatsView

router = DefaultRouter()
router.register(r'user-list', UserViewSet, basename='user')
router.register(r'profiles', UserProfileViewSet, basename='userprofile')

urlpatterns = [
    path('', include(router.urls)),
    path('users/stats/', UserStatsView.as_view(), name='user-stats'),
]
