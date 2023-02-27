from rest_framework.exceptions import ValidationError
from django.db import models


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

    year_start = models.DateField(
        auto_now=False,
        auto_now_add=True,
        blank=False,
        null=False,
    )
