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

from .models import Movie, MovieRating, MovieSpecialAttribute, MovieCategory
from .serializers import MovieSerializer, MovieRatingSerializer, MovieSpecialAttributeSerializer


@api_view(['GET'])
@json_response
def get_showing_movies(request):
    movies = Movie.objects.filter(
        publish_date__lte=datetime.datetime.now(),
    )

    user = request.user

    data = []
    for movie in movies:
        movie_data = MovieSerializer(
            instance=movie,
            many=False,
        ).data

        movie_data['id'] = str(movie_data['id'])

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

        if user.is_authenticated and MovieSpecialAttribute.objects.filter(
            user=user,
            movie=movie,
        ).exists():
            movie_saved_hidden = MovieSpecialAttribute.objects.get(
                user=user,
                movie=movie,
            )

            movie_data['saved'] = movie_saved_hidden.saved
            movie_data['hidden'] = movie_saved_hidden.hidden
        else:
            movie_data['saved'] = False
            movie_data['hidden'] = False

        data.append(movie_data)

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
    movie_id = int(movie_id)

    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        raise ValidationError(MOVIE_NOT_EXIST)

    data = MovieSerializer(
        instance=movie,
        many=False,
    ).data

    data['id'] = str(data['id'])

    movie_tags = MovieCategory.objects.filter(
        movie=movie,
    )

    data['tags'] = []
    for movie_tag in movie_tags:
        tag = movie_tag.category

        data['tags'].append(
            CategorySerializer(
                instance=tag,
                many=False,
            ).data
        )

    user = request.user

    if user.is_authenticated:
        if MovieSpecialAttribute.objects.filter(
            user=user,
            movie=movie,
        ).exists():
            movie_saved_hidden = MovieSpecialAttribute.objects.get(
                user=user,
                movie=movie,
            )

            data['saved'] = movie_saved_hidden.saved
            data['hidden'] = movie_saved_hidden.hidden
        else:
            data['saved'] = False
            data['hidden'] = False

        if MovieRating.objects.filter(
            user=user,
            movie=movie,
        ).exists():
            movie_rating = MovieRating.objects.get(
                user=user,
                movie=movie,
            )

            data['user_rating'] = movie_rating.point
        else:
            data['user_rating'] = 0

    else:
        data['saved'] = False
        data['hidden'] = False
        data['user_rating'] = 0

    return data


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
        movie_id = int(movie_id)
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

            if movie_saved.saved == True:
                movie_saved.saved = False
                movie_saved.save()
                data['saved'] = False
                data['hidden'] = movie_saved.hidden
            else:
                movie_saved.saved = True
                movie_saved.save()
                data['saved'] = True
                data['hidden'] = movie_saved.hidden

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            data['id'] = str(data['id'])

            movie_tags = MovieCategory.objects.filter(
                movie=movie,
            )

            data['tags'] = []
            for movie_tag in movie_tags:
                tag = movie_tag.category

                data['tags'].append(
                    CategorySerializer(
                        instance=tag,
                        many=False,
                    ).data
                )

            user = request.user

            if user.is_authenticated and MovieSpecialAttribute.objects.filter(
                user=user,
                movie=movie,
            ).exists():
                movie_saved_hidden = MovieSpecialAttribute.objects.get(
                    user=user,
                    movie=movie,
                )

                data['saved'] = movie_saved_hidden.saved
                data['hidden'] = movie_saved_hidden.hidden
            else:
                data['saved'] = False
                data['hidden'] = False

            return data

        except MovieSpecialAttribute.DoesNotExist:
            movie_saved = MovieSpecialAttribute.objects.create(
                user=user,
                movie=movie,
                saved=True,
            )

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            data['saved'] = True
            data['hidden'] = False

            return MovieSpecialAttributeSerializer(
                instance=movie_saved,
                many=False,
            ).data
    else:
        raise ValidationError(PLEASE_LOGIN)


@api_view(['GET'])
@json_response
def get_saved_movie(request):
    user = request.user

    movies_saved = MovieSpecialAttribute.objects.filter(
        user=user,
        saved=True,
    )

    data = []
    for movie_saved in movies_saved:
        movie_data = MovieSpecialAttributeSerializer(
            instance=movie_saved,
            many=False,
        ).data

        movie = movie_saved.movie

        movie_data['movie'] = MovieSerializer(
            instance=movie,
            many=False,
        ).data

        movie_tags = MovieCategory.objects.filter(
            movie=movie,
        )

        movie_data['movie']['tags'] = []
        for movie_tag in movie_tags:
            tag = movie_tag.category

            movie_data['movie']['tags'].append(
                CategorySerializer(
                    instance=tag,
                    many=False,
                ).data
            )

        data.append(movie_data)

    return data


@api_view(['POST'])
@json_response
def hide_movie(request):
    user = request.user

    if user.is_authenticated:
        data = request.data.copy()

        movie_id = data.get('movie_id', None)
        movie_id = int(movie_id)
        movie = Movie.get_by_id(id=movie_id)

        try:
            movie_hidden = MovieSpecialAttribute.objects.get(
                user=user,
                movie=movie,
            )

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            data['id'] = str(data['id'])

            movie_tags = MovieCategory.objects.filter(
                movie=movie,
            )

            data['tags'] = []
            for movie_tag in movie_tags:
                tag = movie_tag.category

                data['tags'].append(
                    CategorySerializer(
                        instance=tag,
                        many=False,
                    ).data
                )

            if movie_hidden.hidden == True:
                movie_hidden.hidden = False
                movie_hidden.save()
                data['hidden'] = False
                data['saved'] = movie_hidden.saved
            else:
                movie_hidden.hidden = True
                movie_hidden.save()
                data['saved'] = movie_hidden.saved
                data['hidden'] = True

            return data
        except MovieSpecialAttribute.DoesNotExist:
            movie_save = MovieSpecialAttribute.objects.create(
                user=user,
                movie=movie,
                hidden=True,
            )

            data = MovieSerializer(
                instance=movie,
                many=False,
            ).data

            data['id'] = str(data['id'])

            movie_tags = MovieCategory.objects.filter(
                movie=movie,
            )

            data['tags'] = []
            for movie_tag in movie_tags:
                tag = movie_tag.category

                data['tags'].append(
                    CategorySerializer(
                        instance=tag,
                        many=False,
                    ).data
                )

            data['hidden'] = True
            data['saved'] = False

            return data
    else:
        raise ValidationError(PLEASE_LOGIN)


@api_view(['GET'])
@json_response
def get_recommend_movies(request):
    user = request.user

    if user.is_authenticated:
        data = MovieRating.objects.all().values_list(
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
