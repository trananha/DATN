from rest_framework.exceptions import ValidationError
from django.db import models

from utils.messages import MOVIE_NOT_EXIST
from user_account.models import User
from category.models import Category
from actor.models import Actor
from attachment.models import Attachment


class Movie(models.Model):
    attachment = models.ForeignKey(
        to=Attachment,
        on_delete=models.SET_NULL,
        to_field='uid',
        related_name='movie_fk_attachment',
        db_column='attachment_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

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

    is_published = models.BooleanField(
        default=False,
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

    num_save = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    description = models.TextField(
        null=True,
        blank=True,
    )

    deleted = models.BooleanField(
        default=False,
        null=False,
        blank=False,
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
        return f'{self.id}- {self.name}'


class MovieCategory(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecategory_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    tag = models.ForeignKey(
        to=Category,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecategory_fk_tag',
        db_column='category_id',
        db_constraint=False,
        null=True,
        blank=True,
    )

    class Meta:
        unique_together = (
            ('movie', 'tag',),
        )

    def __str__(self):
        return f'{self.movie} + {self.tag}'


class MovieActor(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieactor_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    actor = models.ForeignKey(
        to=Actor,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieactor_fk_actor',
        db_column='actor_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    class Meta:
        unique_together = (
            ('movie', 'actor',),
        )


class MovieUser(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieuser_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movieuser_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    saved = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

    hidden = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )
    
    point = models.IntegerField(
        default=0,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    class Meta:
        unique_together = (
            ('movie', 'user',),
        )

    def __str__(self):
        return f'{self.user} -> {self.movie}\n- saved: {self.saved} - hidden: {self.hidden} - point: {self.point}'


class MovieRecommend(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierecommend_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='movierecommend_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    class Meta:
        unique_together = (
            ('movie', 'user',),
        )

    def __str__(self):
        return f'{self.movie} -> {self.user}'
