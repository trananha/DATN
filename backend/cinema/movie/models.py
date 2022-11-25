import uuid
from django.db import models

from category.models import Category
from actor.models import Actor


class Movie(models.Model):
    uid = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
        primary_key=True,
    )

    name = models.CharField(
        max_length=255,
        blank=False,
        null=False,
    )

    country = models.CharField(
        max_length=255,
        blank=False,
        null=False,
    )

    publish_date = models.DateField(
        auto_now=False,
        auto_now_add=True,
        editable=True,
        null=False,
        blank=False,
    )

    studio = models.CharField(
        max_length=255,
        blank=True,
        null=True,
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

    rating = models.FloatField(
        default=0.00,
        null=False,
        blank=False,
    )

    description = models.TextField(
        null=True,
        blank=True,
    )

    class Meta:
        unique_together = (
            'name',
        )

    @staticmethod
    def get_by_uid(name: str):
        try:
            return Movie.objects.get(
                name=name,
            )
        except Movie.DoesNotExist:
            return None

class MovieCategory(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='moviecategory_fk_movie',
        db_column='movie_uid',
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

class MovieActor(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='uid',
        related_name='movieactor_fk_movie',
        db_column='movie_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    actor = models.ForeignKey(
        to=Actor,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieactor_fk_actor',
        db_column='actor_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    class Meta:
        unique_together = (
            ('movie', 'actor',),
        )
