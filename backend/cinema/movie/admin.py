from django.contrib import admin

from .models import Movie, MovieCategory, MovieActor, MovieRecommend

admin.site.register(Movie)
admin.site.register(MovieCategory)
admin.site.register(MovieActor)
admin.site.register(MovieRecommend)
