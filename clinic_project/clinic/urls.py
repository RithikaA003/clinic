from django.urls import path
from .views import (RegisterView,LoginView, UserProfile, DoctorList, AppointmentCreate, AppointmentList)

urlpatterns = [
    path('register/', RegisterView.as_view(),),
    path('login/', LoginView.as_view()),
    path('profile/', UserProfile.as_view()),
    path('doctors/', DoctorList.as_view()),
    path('appointments/create/', AppointmentCreate.as_view()),
    path('appointments/', AppointmentList.as_view()),
]
