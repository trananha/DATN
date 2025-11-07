from django.contrib import admin

from .models import (
    Movie, MovieCategory,
    MovieUser,
    MovieRecommend,
)

admin.site.register(Movie)
admin.site.register(MovieCategory)
admin.site.register(MovieUser)
admin.site.register(MovieRecommend)
