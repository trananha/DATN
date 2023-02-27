from rest_framework.exceptions import ValidationError
from django.db import models

from branch.models import Branch


class Room(models.Model):
    name = models.CharField(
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
        null=True,
        blank=True,
    )

    num_column = models.IntegerField(
        null=False,
        blank=False,
    )

    num_row = models.IntegerField(
        null=False,
        blank=False,
    )
