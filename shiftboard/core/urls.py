from django.urls import path

from .views import *

urlpatterns = [
    path("login", LoginView.as_view(), name="login"),
    path("employees", EmployeeListView.as_view(), name="employee-list"),
    path("employee/register", EmployeeRegisterView.as_view(), name="employee-register"),
    path("shifts", ShiftListCreateView.as_view(), name="shift-list-create"),
    path("shift/<int:pk>", ShiftDeleteView.as_view(), name="shift-delete"),
]
