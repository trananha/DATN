from django.urls import path

from branch import views


urlpatterns = [
    path('create/', views.create_branch),
    path('edit/', views.edit_branch),
    path('info/', views.get_info_branch),
    path('all/', views.get_all_branches),
]
