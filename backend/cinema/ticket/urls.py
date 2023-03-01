from django.urls import path

from ticket import views


urlpatterns = [
    path('create/', views.create_ticket),
]
