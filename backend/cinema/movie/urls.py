from django.urls import path

from movie import views, views_admin

urlpatterns = [
    # Normal user paths
    path('publish/', views.get_movies_showing_upcoming),
    path('tag/', views.get_movies_by_tag),
    path('detail/', views.get_detail_movie),
    path('saved/', views.get_saved_movie),
    path('recommend/', views.get_recommend_movies),
    path('similar/', views.get_movies_similar_by_tags),
    path('sorted/', views.get_movies_sorted_by_type),

    path('rate/', views.rate_movie),
    path('save/', views.save_movie),
    path('hide/', views.hide_movie),

    # Admin paths
    path('all/', views_admin.get_all_movies),
    path('edit/', views_admin.edit_movie_info),
    path('create/', views_admin.create_movie),
    path('statistics/', views_admin.get_statistic),

    path('import/', views_admin.import_movielens),
]
