import uuid
from rest_framework.exceptions import ValidationError
from django.db import models

from seat.models import Seat
from user_account.models import User
from showtime.models import Showtime


class Ticket(models.Model):
    uid = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
        primary_key=True,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='ticket_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    showtime = models.ForeignKey(
        to=Showtime,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticket_fk_showtime',
        db_column='showtime_uid',
        db_constraint=False,
        null=False,
        blank=False,
    )

    paid = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

    created_at = models.DateTimeField(
        auto_now=False,
        auto_now_add=True,
        null=False,
        blank=False,
    )

    total = models.IntegerField(
        null=False,
        blank=False,
        default=0,
    )

    num_seats = models.IntegerField(
        null=False,
        blank=False,
        default=0,
    )


class TicketSeat(models.Model):
    uid = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
        primary_key=True,
    )

    ticket = models.ForeignKey(
        to=Ticket,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticketseat_fk_ticket',
        db_column='ticket_uid',
        db_constraint=False,
        null=False,
        blank=False,
    )

    seat = models.ForeignKey(
        to=Seat,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticketseat_fk_seat',
        db_column='seat_uid',
        db_constraint=False,
        null=False,
        blank=False,
    )
