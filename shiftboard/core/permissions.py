from rest_framework.permissions import BasePermission

from .models import User


class IsAdmin(BasePermission):
    """
    Allow only Admin role users.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and getattr(request.user, "role", None) == User.ROLE_ADMIN
        )
