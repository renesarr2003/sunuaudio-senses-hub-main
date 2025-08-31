from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib import messages
from django.db import IntegrityError
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Informations supplémentaires', {
            'fields': ('role', 'is_verified', 'phone', 'date_registered', 'last_login_date', 'registration_ip', 'is_active_account'),
        }),
    )
    list_display = ('username', 'email', 'role', 'is_active', 'is_staff', 'is_verified', 'date_registered')
    list_filter = ('role', 'is_active', 'is_staff', 'is_verified', 'is_active_account')
    search_fields = ('username', 'email', 'first_name', 'last_name')
    readonly_fields = ('date_registered', 'last_login_date', 'registration_ip')
    
    def save_model(self, request, obj, form, change):
        """Gère la sauvegarde avec gestion d'erreur pour les emails en double"""
        try:
            super().save_model(request, obj, form, change)
        except IntegrityError as e:
            if 'UNIQUE constraint failed: users_user.email' in str(e):
                messages.error(
                    request, 
                    f"Erreur : Un utilisateur avec l'email '{obj.email}' existe déjà. "
                    "Veuillez utiliser un email différent ou modifier l'utilisateur existant."
                )
                return
            else:
                raise e
