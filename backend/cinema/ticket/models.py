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

    movie_name = models.CharField(
        max_length=255,
        blank=False,
        null=False,
    )

    seat = models.TextField(
        max_length=500,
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
