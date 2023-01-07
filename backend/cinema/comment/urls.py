from django.urls import path

from comment import views

urlpatterns = [
    path('send/', views.send_comment),
    path('get/', views.get_all_comments),
]
