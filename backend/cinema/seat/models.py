from rest_framework.exceptions import ValidationError
from django.db import models

from room.models import Room


class Seat(models.Model):
    id_seat = models.CharField(
        max_length=10,
        blank=False,
        null=False,
    )

    is_booked = models.BooleanField(
        default=False,
        blank=False,
        null=False,
    )

    seat_type = models.CharField(
        default='Ghế thường',
        max_length=30,
        null=False,
        blank=False,
    )

    room = models.ForeignKey(
        to=Room,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='seat_fk_room',
        db_column='room_id',
        db_constraint=False,
        null=True,
        blank=True,
    )
