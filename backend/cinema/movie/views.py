import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch
import numpy as np

from utils.filtering import CollaborativeFiltering
from utils.api_decorator import json_response
from utils.messages import (
    UID_REQUIRED, MOVIE_NOT_EXIST,
    PLEASE_LOGIN,
)
from utils.format_output import *
from category.serializers import CategorySerializer

from .models import Movie, MovieUser, MovieCategory
from .serializers import MovieSerializer, MovieUserSerializer


def detail_movie(data, user):
    if user.is_authenticated:
        for movie in data:
            movie_user = MovieUser.objects.filter(
                movie=movie['id'],
                user=user,
            )

            if movie_user.exists():
                movie_user = movie_user.first()

                movie['saved'] = movie_user.saved
                movie['hidden'] = movie_user.hidden
                movie['user_rating'] = movie_user.point

    else:
        for movie in data:
            movie['saved'] = False
            movie['hidden'] = False
            movie['user_rating'] = 0

    return data


@api_view(['GET'])
@json_response
def get_showing_movies(request):
    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        publish_date__lte=datetime.datetime.now(),
    )

    movie_data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    user = request.user

    data = detail_movie(
        data=movie_data,
        user=user,
    )

    return data


@api_view(['GET'])
@json_response
def get_all_movies(request):
    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).all()

    movie_data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    user = request.user

    data = detail_movie(
        data=movie_data,
        user=user,
    )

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

    return MovieSerializer(
        instance=movie,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def get_detail_movie(request):
    data = request.data.copy()

    movie_id = data.pop("movie_id", None)
    movie_id = int(movie_id)
    
    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie_id,
    )

    if not movies.exists():
        raise ValidationError(
            message=MOVIE_NOT_EXIST
        )

    movie_data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    user = request.user

    data = detail_movie(
        data=movie_data,
        user=user,
    )

    return data[0]


@api_view(['POST'])
@json_response
def rate_movie(request):
    user = request.user

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    data = request.data.copy()

    str_point = data.get('point', 1)
    point = int(str_point)

    movie_id = data.get('movie_id', None)
    movie_id = int(movie_id)

    movie = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie_id,
    )

    if not movie.exists():
        raise ValidationError(
            message=MOVIE_NOT_EXIST
        )

    movie = movie[0]

    rating = MovieUser.objects.filter(
        movie=movie,
        user=user,
    )

    if rating.exists() and rating[0].point > 0:
        rating = rating[0]

        movie_rating = movie.rating
        num_rating = movie.num_rating

        movie.rating = (movie_rating*num_rating-rating.point+point)/num_rating
        movie.save()

        rating.point = point
        rating.save()

    else:
        if rating.exists() and rating[0].point == 0:
            rating = rating[0]
        else:
            rating = MovieUser.objects.create(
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

        rating.point = point
        rating.save()

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data

    data['saved'] = rating.saved
    data['hidden'] = rating.hidden
    data['user_rating'] = rating.point

    return data


@api_view(['POST'])
@json_response
def create_movies(request):
    data = request.data.copy()

    name = data.get('name', None)
    country = data.get('country', None)
    director = data.get('director', None)
    duration = data.get('duration', 120)
    studio = data.get('studio', None)
    description = data.get('description', None)

    movie = Movie.objects.create(
        name=name,
        country=country,
        director=director,
        duration=duration,
        studio=studio,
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

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    data = request.data.copy()

    movie_id = data.get('movie_id', None)
    movie_id = int(movie_id)

    movie = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie_id,
    )

    if not movie.exists():
        raise ValidationError(
            message=MOVIE_NOT_EXIST
        )

    movie = movie[0]

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data

    movie_user = MovieUser.objects.filter(
        movie=movie,
        user=user,
    )

    if movie_user.exists():
        movie_user = movie_user[0]

        if movie_user.saved == True:
            movie_user.saved = False
            movie.num_save = movie.num_save-1
        else:
            movie_user.saved = True
            movie.num_save = movie.num_save+1

        movie_user.save()
        movie.save()

    else:
        movie_user = MovieUser.objects.create(
            user=user,
            movie=movie,
            saved=True,
        )

    data['saved'] = movie_user.saved
    data['hidden'] = movie_user.hidden
    data['user_rating'] = movie_user.point

    return data


@api_view(['GET'])
@json_response
def get_saved_movie(request):
    user = request.user

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    movies_saved = list(
        MovieUser.objects.filter(
            user=user,
            saved=True,
        ).values_list(
            'movie__id',
            flat=True,
        )
    )

    movie = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id__in=movies_saved,
    )

    movie_data = MovieSerializer(
        instance=movie,
        many=True,
    ).data

    data = detail_movie(
        data=movie_data,
        user=user,
    )

    return data


@api_view(['POST'])
@json_response
def hide_movie(request):
    user = request.user

    if not user.is_authenticated:
        raise ValidationError(PLEASE_LOGIN)

    data = request.data.copy()

    movie_id = data.get('movie_id', None)
    movie_id = int(movie_id)

    movie = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie_id,
    )

    if not movie.exists():
        raise ValidationError(
            message=MOVIE_NOT_EXIST
        )

    movie = movie[0]

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data

    movie_user = MovieUser.objects.filter(
        movie=movie,
        user=user,
    )

    if movie_user.exists():
        movie_user = movie_user[0]

        movie_user.hidden = False if movie_user.hidden == True else True

        movie_user.save()

    else:
        movie_user = MovieUser.objects.create(
            user=user,
            movie=movie,
            hidden=True,
        )

    data['saved'] = movie_user.saved
    data['hidden'] = movie_user.hidden
    data['user_rating'] = movie_user.point

    return data


@api_view(['GET'])
@json_response
def get_recommend_movies(request):
    user = request.user

    if user.is_authenticated:
        data = MovieUser.objects.all().values_list(
            'user_id',
            'movie_id',
            'point'
        )

        list_data = list(data)

        Y_data = np.array(list_data)

        rs = CollaborativeFiltering(Y_data, k=2, uuCF=0)
        rs.fit()

        movies_id = rs.get_recommend_movies(user_id=user.id)

        data = []
        for id in movies_id:
            movie = Movie.objects.get(id=id)

            movie_data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            movie_tags = MovieCategory.objects.filter(
                movie=movie,
            )

            movie_data['tags'] = []
            for movie_tag in movie_tags:
                tag = movie_tag.category

                movie_data['tags'].append(
                    CategorySerializer(
                        instance=tag,
                        many=False,
                    ).data
                )

            data.append(movie_data)

        return data
    else:
        raise ValidationError(PLEASE_LOGIN)
