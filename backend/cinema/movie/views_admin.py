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
def edit_movie_info(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()
    movie_id = data.get("movie_id", None)

    if (movie_id is None):
        raise ValidationError(
            message=ID_REQUIRED
        )

    movie = Movie.get_by_id(id=movie_id)

    name = data.get('name', movie.name)
    country = data.get('country', movie.country)
    director = data.get('director', movie.director)
    duration = data.get('duration', movie.duration)
    studio = data.get('studio', movie.studio)
    description = data.get('description', movie.description)

    data_deleted = data.get('deleted', movie.deleted)
    if data_deleted == 'true':
        deleted = True
    elif data_deleted == 'false':
        deleted = False
    else: raise ValidationError(
        FIELD_INPUT_TRUE_FALSE
    )

    movie.name = name
    movie.country = country
    movie.director = director
    movie.duration = int(duration)
    movie.studio = studio
    movie.description = description
    movie.deleted = deleted

    movie.save()

    movie_categories = data.get('tags', '')
    curr_categories = movie_categories.split(',') if movie_categories != '' else []

    past_categories = list(MovieCategory.objects.values_list(
        'tag__name',
        flat=True,
    ).filter(
        movie=movie,
    ))

    for category in past_categories:
        if category in curr_categories:
            curr_categories.remove(category)
            continue
        else:
            movie_category = MovieCategory.objects.get(
                tag__name=category,
                movie=movie,
            )
            movie_category.delete()

    if curr_categories != []:
        new_movie_categories = []
        for category in curr_categories:
            tag = Category.objects.get_or_create(
                name=category,
            )[0]

            movie_category = MovieCategory(
                movie=movie,
                tag=tag,
            )
            new_movie_categories.append(movie_category)

        MovieCategory.objects.bulk_create(
            objs=new_movie_categories,
        )

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie.id,
    )

    movie_data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    data = detail_movie(
        data=movie_data,
        user=user,
    )

    return data[0]


@api_view(['POST'])
@json_response
def create_movie(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.POST.copy()

    """Create attachment for movie image"""
    file = request.FILES.pop('file')[0]

    file_storage = FileSystemStorage(location='../../frontend/public/image/')
    fname = file_storage.save(file.name, file)
    file_name = f"{file.name}{datetime.datetime.now()}"

    name = data.pop('name', None)[0]
    country = data.pop('country', None)[0]
    director = data.pop('director', None)[0]
    duration = data.pop('duration', 120)[0]
    studio = data.pop('studio', None)[0]
    description = data.pop('description', None)[0]

    movie_categories = data.pop('tags', '')[0]
    categories = movie_categories.split(',') if movie_categories != '' else []

    new_attachment = Attachment.objects.create(
        file_name=file_name,
        display_name=file.name,
        file_path='{}{}'.format('/image', file_storage.url(fname)),
        **data,
        user=user,
    )

    movie = Movie.objects.create(
        attachment=new_attachment,
        name=name,
        country=country,
        director=director,
        duration=duration,
        studio=studio,
        description=description,
    )

    if categories != []:
        movie_tags = []
        for category in categories:
            tag = Category.objects.get_or_create(
                name=category,
            )[0]

            movie_tag = MovieCategory(
                movie=movie,
                tag=tag,
            )
            movie_tags.append(movie_tag)

        MovieCategory.objects.bulk_create(
            objs=movie_tags,
        )

    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        id=movie.id,
    )

    movie_data = MovieSerializer(
        instance=movies,
        many=True,
    ).data

    data = detail_movie(
        data=movie_data,
        user=user,
    )

    return data[0]
