from django.urls import path

from movie import views

urlpatterns = [
    path('publish/', views.get_showing_movies),
    path('all/', views.get_all_movies),
    path('detail/', views.get_detail_movie),
    path('edit_date/', views.edit_date_movie),
    path('rate/', views.rate_movie),
    path('create/', views.create_movies),
    path('save/', views.save_movie),
    path('saved/', views.get_saved_movie),
    path('hide/', views.hide_movie),
    path('recommend/', views.get_recommend_movies)
]
