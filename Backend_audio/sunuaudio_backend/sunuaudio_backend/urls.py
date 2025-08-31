from django.contrib import admin
from django.http import HttpResponseRedirect
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from rest_framework_simplejwt.views import TokenRefreshView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from users.views import CustomTokenObtainPairView, RegisterView, LogoutView

urlpatterns = [
    # Redirection racine vers l'admin
    path('', lambda request: HttpResponseRedirect('/admin/')),
    path('admin/', admin.site.urls),
    
    # Toutes les routes de l'API
    path('api/', include('users.urls')), 
    path('api/', include('audio.urls')),
    path('api/videos/', include('videos.urls')),
    path('api/', include('playlists.urls')),
    path('api/', include('events.urls')),
    path('api/analytics/', include('analytics.urls')),
    path('api/', include('artists.urls')),
    
    # Auth JWT - URLs directes pour éviter les conflits
    path('api/auth/login/', CustomTokenObtainPairView.as_view(), name='auth_login'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/token/logout/', LogoutView.as_view(), name='token_logout'),
    path('api/users/register/', RegisterView.as_view(), name='user-register'),
    path('api/users/login/', CustomTokenObtainPairView.as_view(), name='user-login'),
    path('api/users/logout/', LogoutView.as_view(), name='user-logout'),

    # Docs
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

