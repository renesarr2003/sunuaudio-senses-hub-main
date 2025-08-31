from rest_framework.routers import DefaultRouter
from .views import AudioViewSet, PaymentViewSet, UserPurchaseViewSet

router = DefaultRouter()
router.register('audio', AudioViewSet, basename='audio')
router.register('payments', PaymentViewSet, basename='payments')
router.register('purchases', UserPurchaseViewSet, basename='purchases')

urlpatterns = router.urls
