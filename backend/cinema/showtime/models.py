import uuid
from django.db import models
from user_account.models import User

from movie.models import Movie


class Showtime(models.Model):
    uid = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
        primary_key=True,
    )

    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='showtime_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    date = models.DateTimeField(
        auto_now=False,
        auto_now_add=True,
        editable=True,
        null=False,
        blank=False,
    )

    time = models.TimeField(
        null=False,
        blank=False,
    )

    is_sold_out = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )
