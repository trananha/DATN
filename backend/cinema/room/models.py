from rest_framework.exceptions import ValidationError
from django.db import models

from utils.messages import ROOM_NOT_EXIST

from branch.models import Branch


class Room(models.Model):
    name = models.CharField(
        max_length=20,
        blank=False,
        null=False,
    )

    branch = models.ForeignKey(
        to=Branch,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='room_fk_branch',
        db_column='branch_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    num_column = models.IntegerField(
        null=False,
        blank=False,
    )

    num_row = models.IntegerField(
        null=False,
        blank=False,
    )

    @staticmethod
    def get_by_name(name):
        try:
            return Room.objects.get(
                name=name,
            )
        except Branch.DoesNotExist:
            raise ValidationError(ROOM_NOT_EXIST)
