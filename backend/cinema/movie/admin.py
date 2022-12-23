from django.contrib import admin

from .models import (Movie, MovieCategory, MovieRating,
                    MovieActor, MovieRecommend, MovieSpecialAttribute)

admin.site.register(Movie)
admin.site.register(MovieCategory)
admin.site.register(MovieActor)
admin.site.register(MovieRecommend)
admin.site.register(MovieRating)
admin.site.register(MovieSpecialAttribute)
