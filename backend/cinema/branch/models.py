from rest_framework.exceptions import NotFound
from django.db import models

from utils.messages import BRANCH_NOT_EXIST


class Branch(models.Model):
    name = models.CharField(
        max_length=255,
        unique=True,
        blank=False,
        null=False,
    )

    address = models.TextField(
        max_length=1024,
        unique=True,
        blank=False,
        null=False,
    )

    phone_number = models.CharField(
        max_length=10,
        null=False,
        blank=False,
    )

    num_rooms = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    date_start = models.DateField(
        auto_now=False,
        auto_now_add=True,
        blank=False,
        null=False,
    )

    @staticmethod
    def get_by_name(name):
        try:
            return Branch.objects.get(
                name=name,
            )
        except Branch.DoesNotExist:
            raise NotFound(BRANCH_NOT_EXIST)

    @staticmethod
    def get_by_id(id):
        try:
            return Branch.objects.get(
                id=id,
            )
        except Branch.DoesNotExist:
            raise NotFound(BRANCH_NOT_EXIST)
