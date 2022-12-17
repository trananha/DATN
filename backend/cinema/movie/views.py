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
    movie_name = data.pop("movie_name", None)

    if (movie_name is None):
        raise ValidationError(
            message=UID_REQUIRED
        )

    movie = Movie.get_by_name(name=movie_name)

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
    movie_id = data.pop("movie_id", None)

    movie = Movie.objects.get(id=movie_id)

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
    movie_id = data.get('movie_id', None)

    point = int(str_point)

    movie = Movie.objects.get(id=movie_id)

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
def create_movies(request):
    data = request.data.copy()

    name = data.get('name', None)
    country = data.get('country', None)
    director = data.get('director', None)
    duration = data.get('duration', 120)
    studio = data.get('studio', None)
    publish_date = data.get('publish_date', None)
    description = data.get('description', None)

    movie = Movie.objects.create(
        name=name,
        country=country,
        director=director,
        duration=duration,
        studio=studio,
        publish_date=publish_date,
        description=description,
    )

    return MovieSerializer(
        instance=movie,
        many=False,
    ).data
