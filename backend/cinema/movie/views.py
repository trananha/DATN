import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view

from utils.api_decorator import json_response
from utils.messages import (
    UID_REQUIRED, MOVIE_NOT_EXIST,
    PLEASE_LOGIN,
)

from .models import Movie, MovieRating, MovieSpecialAttribute
from .serializers import MovieSerializer, MovieRatingSerializer, MovieSpecialAttributeSerializer


@api_view(['GET'])
@json_response
def get_showing_movies(request):
    movies = Movie.objects.all()

    data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    return data

    user = request.user

    movies = Movie.objects.all()

    if user.is_authenticated:
        data = request.data.copy()

        movie_id = data.get('movie_id', None)
        movie = Movie.get_by_id(id=movie_id)

        try:
            MovieSave.objects.get(
                user=user,
                movie=movie,
            )

            return None
        except MovieSave.DoesNotExist:
            movie_save = MovieSave.objects.create(
                user=user,
                movie=movie,
            )

            return MovieSaveSerializer(
                instance=movie_save,
                many=False,
            ).data
    else:
        raise ValidationError(PLEASE_LOGIN)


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

    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        raise ValidationError(MOVIE_NOT_EXIST)

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data

    user = request.user

    if user.is_authenticated:
        try:
            MovieSpecialAttribute.objects.get(
                user=user,
                movie=movie,
                saved=True,
            )
        except MovieSpecialAttribute.DoesNotExist:
            data['saved'] = False

            return data

        data['saved'] = True
    else:
        data['saved'] = False

    return data


@api_view(['POST'])
@json_response
def rate_movie(request):
    user = request.user

    data = request.data.copy()

    str_point = data.get('point', 1)
    point = int(str_point)

    movie_id = data.get('movie_id', None)
    movie = Movie.get_by_id(id=movie_id)

    try:
        rating = MovieRating.objects.get(
            movie=movie,
            user=user,
        )

    except MovieRating.DoesNotExist:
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
            rating_point = point

        movie.rating = rating_point
        movie.num_rating = num_of_rating

        movie.save()

        return MovieRatingSerializer(
            instance=rating,
            many=False,
        ).data

    rating = MovieRating.objects.get(
        movie=movie,
        user=user,
    )

    movie_rating = movie.rating
    num_rating = movie.num_rating

    movie.rating = (movie_rating*num_rating-rating.point+point)/num_rating
    movie.save()

    rating.point = point
    rating.save()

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


@api_view(['POST'])
@json_response
def save_movie(request):
    user = request.user

    if user.is_authenticated:
        data = request.data.copy()

        movie_id = data.get('movie_id', None)
        movie = Movie.get_by_id(id=movie_id)

        try:
            movie_saved = MovieSpecialAttribute.objects.get(
                user=user,
                movie=movie,
            )

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            if movie_saved.saved==True:
                movie_saved.saved = False
                movie_saved.save()
                data['saved'] = False
            else:
                movie_saved.saved = True
                movie_saved.save()
                data['saved'] = True

            return data
        except MovieSpecialAttribute.DoesNotExist:
            movie_save = MovieSpecialAttribute.objects.create(
                user=user,
                movie=movie,
                saved=True,
            )

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            data['saved'] = True

            return data
    else:
        raise ValidationError(PLEASE_LOGIN)
