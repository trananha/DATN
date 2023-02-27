from django.db import models

from user_account.models import User
from movie.models import Movie


class MovieComment(models.Model):
    movie = models.ForeignKey(
        to=Movie,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecomment_fk_movie',
        db_column='movie_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    user = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='moviecomment_fk_user',
        db_column='user_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    content = models.TextField(
        max_length=1024,
        null=False,
        blank=False,
    )

    num_like = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    num_dislike = models.IntegerField(
        default=0,
        null=False,
        blank=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        null=False,
        blank=False,
    )


class CommentUser(models.Model):
    comment = models.ForeignKey(
        to=MovieComment,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='commentuser_fk_comment',
        db_column='comment_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    actor = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='commentuser_fk_actor',
        db_column='actor_id',
        db_constraint=False,
        null=False,
        blank=False,
    )

    like = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

    dislike = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        null=False,
        blank=False,
    )
