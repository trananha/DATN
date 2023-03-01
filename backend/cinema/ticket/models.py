import uuid
from rest_framework.exceptions import ValidationError
from django.db import models

from seat.models import Seat
from user_account.models import User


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

    seat = models.ForeignKey(
        to=Seat,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='ticket_fk_seat',
        db_column='seat_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        null=False,
        blank=False,
    )
