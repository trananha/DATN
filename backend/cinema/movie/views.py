import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch
from django.core.files.storage import FileSystemStorage
import numpy as np

from utils.filtering import CollaborativeFiltering
from utils.api_decorator import json_response
from utils.messages import *
from utils.format_output import *
from utils.validate_input import validate_user
from category.serializers import CategorySerializer
from category.models import Category
from attachment.models import Attachment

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


@api_view(['POST'])
@json_response
def get_movies_showing_upcoming(request):
    data = request.data.copy()

    data_is_published = data.get('is_published')
    if data_is_published == 'true':
        is_published = True
    elif data_is_published == 'false':
        is_published = False
    else: raise ValidationError(
        FIELD_INPUT_TRUE_FALSE
    )

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        is_published=is_published,
        deleted=False,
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


@api_view(['POST'])
@json_response
def get_movies_sorted_by_type(request):
    data = request.data.copy()

    sort_by = data.get('sort_by', None)

    if sort_by not in ['num_save', 'rating']:
        raise ValidationError(
            'Field input must be num_save or rating'
        )

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        deleted=False,
    ).order_by(
        '-{}'.format(sort_by),
    )

    movies = movies[:10] if len(movies)>10 else movies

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
def get_detail_movie(request):
    data = request.data.copy()

    movie_id = data.get("movie_id", None)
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

    validate_user(user=user)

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
def save_movie(request):
    user = request.user

    validate_user(user=user)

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

    validate_user(user=user)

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
        deleted=False,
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

    validate_user(user=user)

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

    validate_user(user=user)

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
                tag = movie_tag.tag

                movie_data['tags'].append(
                    CategorySerializer(
                        instance=tag,
                        many=False,
                    ).data
                )

            data.append(movie_data)

        return data


@api_view(['POST'])
@json_response
def get_movies_by_tag(request):
    data = request.data.copy()

    category = data.get('tag', None)
    if category is None:
        raise ValidationError(TAG_NAME_REQUIRED)

    tag = Category.objects.get(name=category)

    movie_categories = list(MovieCategory.objects.values_list(
        'movie__name',
        flat=True,
    ).filter(
        tag=tag,
    ))

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        name__in=movie_categories,
        deleted=False,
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


@api_view(['POST'])
@json_response
def get_movies_similar_by_tags(request):
    data = request.data.copy()

    movie_id = data.get('movie_id', None)
    if movie_id is None:
        raise ValidationError(ID_REQUIRED)

    movie = Movie.objects.get(id=movie_id)

    tags = list(MovieCategory.objects.values_list(
        'tag__name',
        flat=True,
    ).filter(
        movie=movie,
    ))

    movies_name = list(MovieCategory.objects.values_list(
        'movie__name',
        flat=True,
    ).filter(
        tag__name__in=tags,
    ))

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        name__in=movies_name,
        deleted=False,
    ).exclude(
        name=movie.name,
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
