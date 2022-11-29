from django.urls import path
from user_account import views


urlpatterns = [
    path('sign_up/', views.sign_up),
    path('info/', views.get_user_info),
]
