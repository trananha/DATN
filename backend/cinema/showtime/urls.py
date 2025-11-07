from django.urls import path

from showtime import views

urlpatterns = [
    path('get/', views.get_showtime_of_a_movie_today),
    path('filter/', views.filter_showtime_of_a_movie),
    path('create/', views.create_showtime),
    path('list/', views.get_list_showtime),
    path('list_showtime_date/', views.get_showtimes_in_a_date),
    path('custom/', views.edit_showtime),
    path('delete/', views.delete_showtime),
]
