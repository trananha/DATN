from rest_framework.exceptions import ValidationError
from django.db import models
from django.db.models.signals import post_save

from utils.messages import MOVIE_NOT_EXIST
from user_account.models import User
from category.models import Category
from actor.models import Actor


class Movie(models.Model):
    name = models.CharField(
        max_length=255,
        unique=True,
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

    num_rating = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    description = models.TextField(
        null=True,
        blank=True,
    )

    def save(self, *args, **kwargs):
        self.rating = round(self.rating, 2)
        super(Movie, self).save(*args, **kwargs)

    @staticmethod
    def get_by_name(name):
        try:
            return Movie.objects.get(
                name=name,
            )
        except Movie.DoesNotExist:
            raise ValidationError(MOVIE_NOT_EXIST)

    @staticmethod
    def get_by_id(id):
        try:
            return Movie.objects.get(
                id=id,
            )
        except Movie.DoesNotExist:
            raise ValidationError(MOVIE_NOT_EXIST)

    def __str__(self):
        return f'{self.name}'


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

    def __str__(self):
        return f'{self.movie} + {self.category}'


class MovieActor(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieactor_fk_movie',
        db_column='movie_id',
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


class MovieRecommend(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierecommend_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierecommend_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    class Meta:
        unique_together = (
            ('movie', 'user',),
        )


class MovieRating(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierating_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierating_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    point = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        unique_together = (
            ('movie', 'user',),
        )

    def __str__(self):
        return f'{self.user} -> ({self.point}) {self.movie.name}'

class MovieSave(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviesave_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviesave_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

class MovieHidden(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviehidden_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviehidden_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=True,
        blank=True,
    )
