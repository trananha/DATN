import uuid
from rest_framework.exceptions import ValidationError
from django.db import models

from room.models import Room
from showtime.models import Showtime
from user_account.models import User


class Chair(models.Model):
    room = models.ForeignKey(
        to=Room,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='chair_fk_room',
        db_column='room_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    name = models.CharField(
        max_length=5,
        null=False,
        blank=False,
    )

    row_no = models.IntegerField(
        null=False,
        blank=False,
    )

    column_no = models.IntegerField(
        null=False,
        blank=False,
    )

    chair_type = models.CharField(
        default='Ghế thường',
        max_length=30,
        null=False,
        blank=False,
    )

    status = models.CharField(
        max_length=20,
        null=False,
        blank=False,
        default='Bình thường',
    )

    ticket_price = models.IntegerField(
        default=3,
        null=False,
        blank=False,
    )

    def save(self, *args, **kwargs):
        if self.chair_type == 'Ghế thường':
            self.ticket_price = 3
        elif self.chair_type == 'VIP':
            self.ticket_price = 6
        super(Chair, self).save(*args, **kwargs)


class Seat(models.Model):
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
        related_name='seat_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    chair = models.ForeignKey(
        to=Chair,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='seat_fk_chair',
        db_column='chair_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    showtime = models.ForeignKey(
        to=Showtime,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='seat_fk_showtime',
        db_column='showtime_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )
