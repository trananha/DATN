from django.urls import path

from seat import views

urlpatterns = [
    path('get_from_showtime/', views.get_seats_showtime),
    path('add_user/', views.edit_field_user_in_seat),
    path('cancel/', views.cancel_seat),
    path('room/', views.get_chairs_room),
    path('edit/', views.edit_chair_info),
]
