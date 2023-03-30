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
def get_showing_movies(request):
    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        is_published=True,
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
def get_upcoming_movies(request):
    movies = Movie.objects.prefetch_related(
        Prefetch(
            'moviecategory_fk_movie',
            to_attr='tags',
        ),
    ).filter(
        is_published=False,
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

    movie.name = name
    movie.country = country
    movie.director = director
    movie.duration = int(duration)
    movie.studio = studio
    movie.description = description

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
                tag = movie_tag.category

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
