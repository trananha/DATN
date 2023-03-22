from django.urls import path

from seat import views

urlpatterns = [
    path('get_from_showtime/', views.get_seats_showtime),
]
