from django.db import models

from user_account.models import User
from movie.models import Movie


class MovieComment(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecomment_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecomment_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    content = models.TextField(
        max_length=1024,
        null=False,
        blank=False,
    )

    num_like = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    num_dislike = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        null=False,
        blank=False,
    )
