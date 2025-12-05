from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User, Employee, Shift


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    # list me kya dikhega
    list_display = ("username", "email", "role", "is_staff", "is_superuser")
    list_filter = ("role", "is_staff", "is_superuser", "is_active")
    search_fields = ("username", "email")
    ordering = ("username",)

    # User create/update form me extra fieldsets
    fieldsets = BaseUserAdmin.fieldsets + (
        ("Role info", {"fields": ("role",)}),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ("Role info", {"fields": ("role",)}),
    )


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ("employee_code", "name", "department", "user")
    search_fields = ("employee_code", "name", "department", "user__username", "user__email")
    list_filter = ("department",)
    autocomplete_fields = ("user",)


@admin.register(Shift)
class ShiftAdmin(admin.ModelAdmin):
    list_display = ("id", "employee", "date", "start_time", "end_time", "created_at")
    list_filter = ("date", "employee__department")
    search_fields = (
        "employee__employee_code",
        "employee__name",
        "employee__user__username",
    )
    autocomplete_fields = ("employee",)
    ordering = ("-date", "start_time")
