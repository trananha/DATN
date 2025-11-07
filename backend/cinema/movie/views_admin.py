from datetime import datetime
from datetime import timedelta
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch
from django.db.models import Sum

from utils.api_decorator import json_response
from utils.messages import *
from utils.format_output import *
from utils.validate_input import validate_user
from category.models import Category
from attachment.models import Attachment
from utils.enums import Attachment_type
from utils.services.firebase_image import upload_image
from showtime.models import Showtime

from .models import Movie, MovieUser, MovieCategory
from .serializers import MovieSerializer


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
        return ValidationError(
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
    else: return ValidationError(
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

    file_name = '{}.{}.{}'.format(file.name, datetime.now().date(), datetime.now().time())

    url = upload_image(
        file_name=file_name,
        file=file,
        poster=True,
    )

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
        file_path=url,
        **data,
        user=user,
        type=Attachment_type.POSTER,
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


@api_view(['GET'])
@json_response
def import_movielens(request):
    # # Reading user file
    # cols =  ['user_id', 'age', 'sex', 'occupation', 'zip_code']
    # users = pd.read_csv(
    #     'movie/ml-100k/u.user',
    #     sep='|',
    #     names=cols,
    #     encoding='latin-1'
    # )

    # users = users.values.tolist()

    # new_users = []
    # for user in users:
    #     new_user = User(
    #         email='bkucinema_user{}@example.com'.format(user[0]),
    #         active=True,
    #     )
    #     new_users.append(new_user)
    # User.objects.bulk_create(new_users)

    # # # Reading items file
    # i_cols = ['movie id', 'movie title' ,'release date','video release date', 'IMDb URL', 'unknown', 'Action', 'Adventure',
    # 'Animation', 'Children\'s', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Fantasy',
    # 'Film-Noir', 'Horror', 'Musical', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'War', 'Western']

    # items = pd.read_csv(
    #     'movie/ml-100k/u.item',
    #     sep='|',
    #     names=i_cols,
    #     encoding='latin-1'
    # )

    # items = items.values.tolist()

    # for item in items:
    #     name = item[1].split(' (')[0]
    #     if not (Movie.objects.filter(name=name).exists()):
    #         new_movie = Movie.objects.create(
    #             name=name,
    #             country='USA',
    #             deleted=True,
    #         )

    # # Reading ratings file
    # r_cols = ['user_id', 'movie_id', 'rating', 'unix_timestamp']

    # ratings_base = pd.read_csv(
    #     'movie/ml-100k/ua.base',
    #     sep='\t',
    #     names=r_cols,
    #     encoding='latin-1'
    # )

    # ratings = ratings_base.values.tolist()

    # movies = Movie.objects.all()
    # for movie in movies:
    #     movie_id = movie.id
    #     movie_rating = list(filter(lambda x: x[1]==movie_id, ratings))

    #     num = 0
    #     point = 0
    #     for rating in movie_rating:
    #         num = num + 1
    #         point = point + rating[2]

    #     movie.num_rating = num
    #     movie.rating = point/num if num!=0 else 0

    #     movie.save()

    movies = Movie.objects.all()
    for movie in movies:
        rating = movie.rating

        if rating >= 4.6:
            movie.num_save = (rating*101)/4.6
            movie.deleted = False
            movie.save()
        else:
            movie.num_save = 0
            movie.save()


@api_view(['POST'])
@json_response
def get_statistic(request):
    data = request.data.copy()

    movie_id = data.get('movie_id', None)
    if movie_id is None:
        return ValidationError(ID_REQUIRED)

    movie = Movie.get_by_id(id=movie_id)

    data = {}

    data['rating'] = movie.rating
    data['num_rating'] = movie.num_rating
    data['num_save'] = movie.num_save
    data['revenue'] = movie.revenue

    movie_showtime = Showtime.objects.filter(
        movie=movie,
    )
    data['num_showtime'] = movie_showtime.count()

    _today = datetime.now().date()
    data['previous_week'] = []

    for day in range(1, 8):
        past_day = _today - timedelta(days=day)
        past_day_data = {
            'date': '{}/{}/{}'.format(past_day.day, past_day.month, past_day.year),
        }

        showtime = movie_showtime.filter(
            date=past_day,
        )

        if showtime.exists():
            past_day_showtime = showtime.aggregate(Sum('num_seats_sold'))
            past_day_data['num_seats_sold'] = past_day_showtime['num_seats_sold__sum']
        else:
            past_day_data['num_seats_sold'] = 0

        data['previous_week'].append(past_day_data)

    return data
