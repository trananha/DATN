from django.urls import path

from showtime import views

urlpatterns = [
    path('movie/', views.get_showtime_of_a_movie),
]
