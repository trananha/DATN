from django.urls import path

from branch import views


urlpatterns = [
    path('create/', views.create_branch),
    path('edit/', views.edit_branch),
]
