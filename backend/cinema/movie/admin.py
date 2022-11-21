from django.contrib import admin

from .models import Movie, MovieCategory

admin.site.register(Movie)
admin.site.register(MovieCategory)
