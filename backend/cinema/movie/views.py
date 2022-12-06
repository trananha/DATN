import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view

from utils.api_decorator import json_response
from utils.messages import UID_REQUIRED, MOVIE_NOT_EXIST

from .models import Movie, MovieRating
from .serializers import MovieSerializer, MovieRatingSerializer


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

    movie = Movie.get_by_uid(uid=movie_uid)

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


@api_view(['POST'])
@json_response
def get_detail_movie(request):
    data = request.data.copy()
    movie_uid = data.pop("movie_uid", None)

    movie = Movie.get_by_uid(uid=movie_uid)

    return MovieSerializer(
        instance=movie,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def rate_movie(request):
    user = request.user

    data = request.data.copy()
    str_point = data.get('point', 1)
    movie_uid = data.get('movie_uid', None)

    point = int(str_point)

    movie = Movie.get_by_uid(uid=movie_uid)

    rating = MovieRating.objects.create(
        movie=movie,
        user=user,
        point=point,
    )

    num_of_rating = movie.num_rating
    num_of_rating = num_of_rating+1

    rating_point = movie.rating

    if (num_of_rating > 1):
        rating_point = rating_point+point
        rating_point = rating_point/2
    elif (num_of_rating == 1):
        rating = rating_point

    movie.rating = rating_point
    movie.num_rating = num_of_rating

    movie.save()

    return MovieRatingSerializer(
        instance=rating,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def get_recommended_movies(request):
    ...
