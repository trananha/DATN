from django.urls import path

from room import views


urlpatterns = [
    path('create/', views.create_room),
]
