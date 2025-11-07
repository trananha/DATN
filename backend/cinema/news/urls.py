from django.urls import path

from news import views

urlpatterns = [
    path('create/', views.create_news),
    path('all/', views.get_list_news),
    path('edit/', views.edit_news),
]
