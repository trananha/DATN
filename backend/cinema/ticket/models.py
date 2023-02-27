from rest_framework.exceptions import ValidationError
from django.db import models

from seat.models import Seat
from user_account.models import User
from movie.models import Movie
from showtime.models import Showtime


class TicketSeat(models.Model):
    showtime = models.ForeignKey(
        to=Showtime,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticketseat_fk_showtime',
        db_column='showtime_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    seat = models.ForeignKey(
        to=Seat,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='ticketseat_fk_seat',
        db_column='seat_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='ticketseat_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=True,
        blank=True,
    )


class Ticket(models.Model):
    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='ticket_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    seat_movie = models.ForeignKey(
        to=TicketSeat,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='ticket_fk_ticketseat',
        db_column='ticketseat_id',
        db_constraint=False,
        null=True,
        blank=True,
    )
