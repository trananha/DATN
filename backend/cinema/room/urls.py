from django.urls import path

from room import views


urlpatterns = [
    path('create/', views.create_room),
    path('get_by_branch/', views.get_rooms_branch),
    path('info/', views.get_room_info),
    path('edit/', views.edit_room_info),
]
