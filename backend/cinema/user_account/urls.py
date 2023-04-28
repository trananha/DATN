from django.urls import path
from user_account import views


urlpatterns = [
    path('sign_up/', views.sign_up),
    path('info/', views.get_current_user_info),
    path('user_info/', views.get_user_info),
    path('set_avatar/', views.set_avatar),
    path('edit/', views.edit_user_info),
    path('activate/', views.activate),
]
