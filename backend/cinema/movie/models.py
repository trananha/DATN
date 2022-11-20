from django.db import models

from category.models import Category


class Movie(models.Model):
    name = models.CharField(
        max_length=255,
        blank=False,
        null=False,
    )

    country = models.CharField(
        max_length=255,
        blank=True,
        null=True,
    )

    year = models.DateField(
        auto_now=False,
        auto_now_add=True,
        null=False,
        blank=False,
    )

    duration = models.IntegerField(
        default=180,
        null=False,
        blank=False,
    )

    director = models.CharField(
        max_length=255,
        blank=True,
        null=True,
    )

    description = models.TextField(
        null=True,
        blank=True,
    )

    category = models.ForeignKey(
        to=Category,
        on_delete=models.SET_NULL,
        to_field='id',
        related_name='movie_fk_category',
        db_column='category_id',
        db_constraint=False,
        null=True,
        blank=True,
    )
