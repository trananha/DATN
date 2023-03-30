from django.urls import path

from movie import views, views_admin

urlpatterns = [
    # Normal user paths
    path('publish/', views.get_showing_movies),
    path('upcoming/', views.get_upcoming_movies),
    path('all/', views.get_all_movies), # admin path?
    path('tag/', views.get_movies_by_tag),
    path('detail/', views.get_detail_movie),
    path('rate/', views.rate_movie),
    path('save/', views.save_movie),
    path('saved/', views.get_saved_movie),
    path('hide/', views.hide_movie),
    path('recommend/', views.get_recommend_movies),
    path('similar/', views.get_movies_similar_by_tags),

    # Admin paths
    path('edit/', views_admin.edit_movie_info),
    path('create/', views_admin.create_movie),
]
