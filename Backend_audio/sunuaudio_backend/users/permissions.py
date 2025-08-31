from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsArtist(BasePermission):
    """
    Autorise uniquement les utilisateurs avec le rôle 'artist'.
    """
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'artist'


class IsAdmin(BasePermission):
    """
    Autorise uniquement les utilisateurs avec le rôle 'admin'.
    """
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'admin'


class IsOwnerOrReadOnly(BasePermission):
    """
    Autorise uniquement le propriétaire de l'objet à le modifier, sinon lecture seule.
    """
    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        return obj == request.user
