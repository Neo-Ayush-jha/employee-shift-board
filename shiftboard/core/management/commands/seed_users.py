# shiftboard/core/management/commands/seed_users.py
from django.core.management.base import BaseCommand
from core.models import User, Employee


class Command(BaseCommand):
    help = "Seed initial admin and normal users"

    def handle(self, *args, **options):
        admin_email = "admin@shiftboard.local"
        admin_username = "admin"
        admin_password = "Admin@123"

        admin_user, created = User.objects.get_or_create(
            username=admin_username,
            defaults={
                "email": admin_email,
                "role": User.ROLE_ADMIN,
            },
        )
        if created:
            admin_user.set_password(admin_password)
            admin_user.is_staff = True
            admin_user.is_superuser = True
            admin_user.save()
            self.stdout.write(self.style.SUCCESS(f"Admin user created: {admin_username}/{admin_password}"))
        else:
            self.stdout.write("Admin user already exists")

        demo_email = "hire-me@anshumat.org"
        demo_password = "HireMe@2025!"

        demo_user, created = User.objects.get_or_create(
            username=demo_email,
            defaults={
                "email": demo_email,
                "role": admin_username,
            },
        )
        if created:
            demo_user.set_password(demo_password)
            demo_user.save()
            self.stdout.write(self.style.SUCCESS(f"Demo user created: {demo_email}/{demo_password}"))
        else:
            self.stdout.write("Demo user already exists")

        admin_employee, _ = Employee.objects.get_or_create(
            user=admin_user,
            defaults={
                "name": "Admin User",
                "employee_code": "ADM001",
                "department": "Management",
            },
        )

        demo_employee, _ = Employee.objects.get_or_create(
            user=demo_user,
            defaults={
                "name": "Demo Employee",
                "employee_code": "EMP001",
                "department": "Engineering",
            },
        )

        self.stdout.write(self.style.SUCCESS("Employees seeded."))
