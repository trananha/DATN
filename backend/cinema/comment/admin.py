from django.contrib import admin

from .models import MovieComment, CommentUser


admin.site.register(MovieComment)
admin.site.register(CommentUser)
