from django.contrib import admin

from .models import (Movie, MovieCategory,
                     MovieActor, MovieUser)

admin.site.register(Movie)
admin.site.register(MovieCategory)
admin.site.register(MovieActor)
admin.site.register(MovieUser)
