from rest_framework.routers import DefaultRouter
from .views import VideoViewSet, VideoPurchaseViewSet

router = DefaultRouter()
router.register('', VideoViewSet, basename='videos')
router.register('video-purchases', VideoPurchaseViewSet, basename='video-purchases')

urlpatterns = router.urls
