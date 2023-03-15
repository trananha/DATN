import uuid
from django.db import models
from user_account.models import User

from movie.models import Movie
from room.models import Room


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
        null=False,
        blank=False,
    )

    date = models.DateField(
        auto_now=False,
        auto_now_add=False,
        editable=True,
        null=True,
        blank=True,
    )

    show_time = models.TimeField(
        auto_now=False,
        auto_now_add=False,
        editable=True,
        null=False,
        blank=False,
    )

    time = models.CharField(
        max_length=2,
        null=False,
        blank=False,
    )

    room = models.ForeignKey(
        to=Room,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='showtime_fk_room',
        db_column='room_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    is_sold_out = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )
