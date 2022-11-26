import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view

from utils.api_decorator import json_response
from utils.messages import UID_REQUIRED

from .models import Movie
from .serializers import MovieSerializer


@api_view(['GET'])
@json_response
def get_showing_movies(request):
    movies = Movie.objects.all()

    data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    return data

@api_view(['POST'])
@json_response
def edit_date_movie(request):
    data = request.data.copy()
    movie_uid = data.pop("movie_uid", None)

    if (movie_uid is None):
        raise ValidationError(
            message=UID_REQUIRED
        )

    try:
        movie = Movie.objects.get(uid=movie_uid)
    except Movie.DoesNotExist:
        return None

    day = data.pop('publish_day', datetime.datetime.now().day)
    month = data.pop('publish_month', datetime.datetime.now().month)
    year = data.pop('publish_year', datetime.datetime.now().year)

    movie.publish_date = datetime.date(year, month, day)
    movie.save()

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data
    return data

@api_view(['GET'])
@json_response
def get_detail_movie(request):
    data = request.data.copy()
    movie_uid = data.pop("movie_uid", None)

    movie = Movie.objects.get(
        uid=movie_uid,
    )

    return MovieSerializer(
        instance=movie,
        many=False,
    ).data
