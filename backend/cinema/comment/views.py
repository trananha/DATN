from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view

from utils.api_decorator import json_response
from utils.messages import *
from movie.models import Movie

from .models import MovieComment
from .serializers import MovieCommentSerializer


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

    movie_id = data.pop('movie_id', None)
    movie_id = int(movie_id)

    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        raise ValidationError(MOVIE_NOT_EXIST)

    comments = MovieComment.objects.filter(
        movie=movie,
    )

    return MovieCommentSerializer(
        instance=comments,
        many=True,
    ).data
