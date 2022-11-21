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

    publish_date = models.DateField(
        auto_now=False,
        auto_now_add=True,
        null=False,
        blank=False,
    )

    duration = models.IntegerField(
        default=120,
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

class MovieCategory(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecategory_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    category = models.ForeignKey(
        to=Category,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecategory_fk_category',
        db_column='category_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    class Meta: 
        unique_together = (
            ('movie', 'category',),
        )
