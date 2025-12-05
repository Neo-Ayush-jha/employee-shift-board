# shiftboard/core/views.py
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import User, Employee, Shift
from .serializers import *
from .permissions import IsAdmin


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """
    Extend default JWT login response with role & username.
    """

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["role"] = user.role
        token["username"] = user.username
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data["user"] = {
            "id": self.user.id,
            "username": self.user.username,
            "email": self.user.email,
            "role": self.user.role,
        }
        return data


class LoginView(TokenObtainPairView):
    """
    POST /login
    { "username": "hire-me@anshumat.org", "password": "HireMe@2025!" }
    -> { access, refresh, user }
    """

    permission_classes = [AllowAny]
    serializer_class = CustomTokenObtainPairSerializer



class EmployeeListView(generics.ListAPIView):
    """
    GET /employees
    Admin only
    """

    queryset = Employee.objects.select_related("user").all()
    serializer_class = EmployeeSerializer
    permission_classes = [IsAuthenticated, IsAdmin]


# core/views.py (continue)


class ShiftListCreateView(generics.ListCreateAPIView):
    """
    GET /shifts?employee=ID&date=YYYY-MM-DD
    POST /shifts
    """

    serializer_class = ShiftSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = Shift.objects.select_related("employee", "employee__user")

        if getattr(user, "role", None) == User.ROLE_USER:
            if hasattr(user, "employee_profile"):
                qs = qs.filter(employee=user.employee_profile)
            else:
                qs = qs.none()

        employee_id = self.request.query_params.get("employee")
        date = self.request.query_params.get("date")

        if employee_id:
            qs = qs.filter(employee__id=employee_id)

        if date:
            qs = qs.filter(date=date)

        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["request"] = self.request
        return ctx



class EmployeeRegisterView(generics.CreateAPIView):
    serializer_class = EmployeeCreateSerializer
    permission_classes = [IsAuthenticated, IsAdmin]


class ShiftDeleteView(APIView):
    """
    DELETE /shift/<id>
    Admin only
    """

    permission_classes = [IsAuthenticated, IsAdmin]

    def delete(self, request, pk):
        shift = get_object_or_404(Shift, pk=pk)
        shift.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
