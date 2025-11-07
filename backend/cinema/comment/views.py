from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch

from utils.api_decorator import json_response
from utils.messages import *
from movie.models import Movie

from .models import MovieComment, CommentUser
from .serializers import MovieCommentSerializer, CommentUserSerializer


@api_view(['POST'])
@json_response
def send_comment(request):
    user = request.user

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    data = request.data.copy()

    movie_id = data.pop('movie_id', None)
    movie_id = int(movie_id)

    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        raise ValidationError(MOVIE_NOT_EXIST)

    content = data.get('content', None)

    if content is None:
        raise ValidationError(CONTENT_IS_EMPTY)

    comment = MovieComment.objects.create(
        movie=movie,
        user=user,
        content=content,
    )

    return MovieCommentSerializer(
        instance=comment,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def get_all_comments(request):
    data = request.data.copy()

    user = request.user

    movie_id = data.pop('movie_id', None)
    movie_id = int(movie_id)

    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        raise ValidationError(MOVIE_NOT_EXIST)

    comments = MovieComment.objects.filter(
        movie=movie,
    )

    data = []

    for comment in comments:
        comment_data = MovieCommentSerializer(
            instance=comment,
            many=False,
        ).data

        if user.is_authenticated and CommentUser.objects.filter(
                user=user,
                comment=comment,
            ).exists():
            comment_user = CommentUser.objects.get(
                user=user,
                comment=comment,
            )

            comment_data['like'] = comment_user.like
            comment_data['dislike'] = comment_user.dislike
        else:
            comment_data['like'] = False
            comment_data['dislike'] = False

        data.append(comment_data)

    return data


@api_view(['POST'])
@json_response
def like_comment(request):
    user = request.user

    data = request.data.copy()

    comment_id = data.pop('comment_id', None)
    comment_id = int(comment_id)

    try:
        comment = MovieComment.objects.get(id=comment_id)
    except MovieComment.DoesNotExist:
        raise ValidationError(COMMENT_NOT_EXIST)

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    if CommentUser.objects.filter(
            user=user,
            comment=comment,
        ).exists():
        comment_user = CommentUser.objects.get(
            user=user,
            comment=comment,
        )

        if comment_user.dislike == False:
            if comment_user.like == False:
                comment_user.like = True
                comment.num_like = comment.num_like+1
            else:
                comment_user.like = False
                comment.num_like = comment.num_like-1
        else:
            comment_user.dislike = False
            comment.num_dislike = comment.num_dislike-1

            comment_user.like = True
            comment.num_like = comment.num_like+1

        comment_user.save()
        comment.save()
    else:
        comment.num_like = comment.num_like+1
        comment.save()

        comment_user = CommentUser.objects.create(
            user=user,
            comment=comment,
            like=True,
        )

    data = MovieCommentSerializer(
        instance=comment,
        many=False,
    ).data

    data['like'] = comment_user.like
    data['dislike'] = comment_user.dislike

    return data


@api_view(['POST'])
@json_response
def dislike_comment(request):
    user = request.user

    data = request.data.copy()

    comment_id = data.pop('comment_id', None)
    comment_id = int(comment_id)

    try:
        comment = MovieComment.objects.get(id=comment_id)
    except MovieComment.DoesNotExist:
        raise ValidationError(COMMENT_NOT_EXIST)

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    if CommentUser.objects.filter(
            user=user,
            comment=comment,
        ).exists():
        comment_user = CommentUser.objects.get(
            user=user,
            comment=comment,
        )

        if comment_user.like == False:
            if comment_user.dislike == False:
                comment_user.dislike = True
                comment.num_dislike = comment.num_dislike+1
            else:
                comment_user.dislike = False
                comment.num_dislike = comment.num_dislike-1
        else:
            comment_user.like = False
            comment.num_like = comment.num_like-1

            comment_user.dislike = True
            comment.num_dislike = comment.num_dislike+1

        comment_user.save()
        comment.save()
    else:
        comment.num_dislike = comment.num_dislike+1
        comment.save()

        comment_user = CommentUser.objects.create(
            user=user,
            comment=comment,
            dislike=True,
        )

    data = MovieCommentSerializer(
        instance=comment,
        many=False,
    ).data

    data['like'] = comment_user.like
    data['dislike'] = comment_user.dislike

    return data
