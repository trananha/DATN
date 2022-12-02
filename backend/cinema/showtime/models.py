import uuid
from django.db import models
# from django.contrib.auth.models import User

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
        to_field='uid',
        related_name='showtime_fk_movie',
        db_column='movie_uid',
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

    is_sold_out = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

class Ticket(models.Model):
    showtime = models.ForeignKey(
        to=Showtime,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticket_fk_showtime',
        db_column='showtime_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    # user = models.ForeignKey(
    #     to=User,
    #     on_delete=models.CASCADE,
    #     to_field='id',
    #     related_name='ticket_fk_user',
    #     db_column='user_id',
    #     db_constraint=False,
    #     null=True,
    #     blank=True,
    # )
