from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_ADMIN = "ADMIN"
    ROLE_USER = "USER"

    ROLE_CHOICES = (
        (ROLE_ADMIN, "Admin"),
        (ROLE_USER, "User"),
    )

    role = models.CharField(max_length=5, choices=ROLE_CHOICES, default=ROLE_USER)

    def __str__(self):
        return f"{self.username} ({self.role})"


class Employee(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="employee_profile",
        null=True,
        blank=True,
    )
    name = models.CharField(max_length=100)
    employee_code = models.CharField(max_length=20, unique=True, editable=False)
    department = models.CharField(max_length=100)

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        related_name="created_employees",
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    def save(self, *args, **kwargs):
        if not self.employee_code:
            last_emp = Employee.objects.order_by("-id").first()
            next_id = (last_emp.id + 1) if last_emp else 1
            self.employee_code = f"EMP{next_id:03d}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.employee_code} - {self.name}"


class Shift(models.Model):
    employee = models.ForeignKey(
        Employee, on_delete=models.CASCADE, related_name="shifts"
    )
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date", "start_time"]

    def __str__(self):
        return f"{self.employee} {self.date} {self.start_time}-{self.end_time}"
