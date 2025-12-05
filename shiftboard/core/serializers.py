from datetime import datetime, timedelta

from rest_framework import serializers

from .models import User, Employee, Shift


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "role"]


class EmployeeSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Employee
        fields = ["id", "name", "employee_code", "department", "user"]


class EmployeeCreateSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    name = serializers.CharField()
    department = serializers.CharField()

    def create(self, validated_data):
        request = self.context.get("request")
        admin_user = request.user

        # Create User
        user = User.objects.create(
            username=validated_data["username"],
            email=validated_data["email"],
            role=User.ROLE_USER
        )
        user.set_password(validated_data["password"])
        user.save()

        # Create Employee
        employee = Employee.objects.create(
            user=user,
            name=validated_data["name"],
            department=validated_data["department"],
            created_by=admin_user
        )

        return employee

    def to_representation(self, instance):
        return EmployeeSerializer(instance).data



class ShiftSerializer(serializers.ModelSerializer):
    employee = EmployeeSerializer(read_only=True)

    employee_id = serializers.PrimaryKeyRelatedField(
        queryset=Employee.objects.all(),
        write_only=True,
        required=False,
        source="employee",
    )

    class Meta:
        model = Shift
        fields = [
            "id",
            "employee",
            "employee_id",
            "date",
            "start_time",
            "end_time",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate(self, attrs):
        request = self.context.get("request")
        user = request.user if request else None

        employee = attrs.get("employee")

        if user and getattr(user, "role", None) == User.ROLE_USER:
            if not hasattr(user, "employee_profile"):
                raise serializers.ValidationError(
                    {"non_field_errors": ["No employee profile linked to user."]}
                )
            employee = user.employee_profile
            attrs["employee"] = employee

        if not employee:
            raise serializers.ValidationError(
                {"non_field_errors": ["Employee is required."]}
            )

        date = attrs.get("date")
        start_time = attrs.get("start_time")
        end_time = attrs.get("end_time")

        if not all([date, start_time, end_time]):
            return attrs

        start_dt = datetime.combine(date, start_time)
        end_dt = datetime.combine(date, end_time)

        if end_dt <= start_dt:
            raise serializers.ValidationError(
                {"non_field_errors": ["End time must be after start time."]}
            )

        duration = end_dt - start_dt
        if duration < timedelta(hours=4):
            raise serializers.ValidationError(
                {"non_field_errors": ["Shift must be at least 4 hours long."]}
            )

        qs = Shift.objects.filter(employee=employee, date=date)
        if self.instance:
            qs = qs.exclude(id=self.instance.id)

        for existing in qs:
            ex_start = datetime.combine(existing.date, existing.start_time)
            ex_end = datetime.combine(existing.date, existing.end_time)

            if not (end_dt <= ex_start or start_dt >= ex_end):
                raise serializers.ValidationError(
                    {
                        "non_field_errors": [
                            f"Shift overlaps with existing shift {existing.start_time}-{existing.end_time}."
                        ]
                    }
                )

        return attrs
