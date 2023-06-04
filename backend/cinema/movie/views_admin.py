import datetime
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch
from django.core.files.storage import FileSystemStorage
import pandas as pd
import pyrebase

from utils.api_decorator import json_response
from utils.messages import *
from utils.format_output import *
from utils.validate_input import validate_user
from category.models import Category
from attachment.models import Attachment
from utils.enums import Attachment_type
from user_account.models import User

from .models import Movie, MovieUser, MovieCategory
from .serializers import MovieSerializer


config = {
    "apiKey": "AIzaSyD8mdCffdXxp5OQSUHgW2Algw-VUEcydd4",
    "authDomain": "bkucinema-f5cc2.firebaseapp.com",
    "projectId": "bkucinema-f5cc2",
    "storageBucket": "bkucinema-f5cc2.appspot.com",
    "messagingSenderId": "565569544019",
    "appId": "1:565569544019:web:251899dae6ea9d09968ba6",
    "measurementId": "G-718Z8612TJ",
    "databaseURL": "https://console.firebase.google.com/project/bkucinema-f5cc2/storage/bkucinema-f5cc2.appspot.com/files"
}

firebase = pyrebase.initialize_app(config)
storage = firebase.storage()

auth = firebase.auth()
email = 'bkucinema@gmail.com'
password = 'bkucinema123456'
firebase_user = auth.sign_in_with_email_and_password(email, password)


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

    file_name = '{}.{}.{}'.format(file.name, datetime.now().date(), datetime.now().time())
    storage.child("image/" + file_name).put(file)

    url = storage.child('image/'+file_name).get_url(firebase_user['idToken'])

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
    # Reading user file
    cols =  ['user_id', 'age', 'sex', 'occupation', 'zip_code']
    users = pd.read_csv(
        'movie/ml-100k/u.user',
        sep='|',
        names=cols,
        encoding='latin-1'
    )

    users = users.values.tolist()

    new_users = []
    for user in users:
        new_user = User(
            email='bkucinema_user{}@example.com'.format(user[0]),
            active=True,
        )
        new_users.append(new_user)
    User.objects.bulk_create(new_users)

    # # Reading items file
    i_cols = ['movie id', 'movie title' ,'release date','video release date', 'IMDb URL', 'unknown', 'Action', 'Adventure',
    'Animation', 'Children\'s', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Fantasy',
    'Film-Noir', 'Horror', 'Musical', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'War', 'Western']

    items = pd.read_csv(
        'movie/ml-100k/u.item',
        sep='|',
        names=i_cols,
        encoding='latin-1'
    )

    items = items.values.tolist()

    for item in items:
        name = item[1].split(' (')[0]
        if not (Movie.objects.filter(name=name).exists()):
            new_movie = Movie.objects.create(
                name=name,
                country='USA',
                deleted=True,
            )

    # Reading ratings file
    r_cols = ['user_id', 'movie_id', 'rating', 'unix_timestamp']

    ratings_base = pd.read_csv(
        'movie/ml-100k/ua.base',
        sep='\t',
        names=r_cols,
        encoding='latin-1'
    )

    ratings = ratings_base.values.tolist()

    movies = Movie.objects.all()
    for movie in movies:
        movie_id = movie.id
        movie_rating = list(filter(lambda x: x[1]==movie_id, ratings))

        num = 0
        point = 0
        for rating in movie_rating:
            num = num + 1
            point = point + rating[2]

        movie.num_rating = num
        movie.rating = point/num if num!=0 else 0

        movie.save()
