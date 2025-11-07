from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np
import pandas as pd

from utils.filtering import CollaborativeFiltering

from .models import MovieUser, MovieRecommend, Movie


@receiver(
    post_save,
    sender=MovieUser,
)
def update_recommended_movie(sender, instance, **kwargs):
    # Reading ratings file from MovieLens100k
    # r_cols = ['user_id', 'movie_id', 'rating', 'unix_timestamp']

    # ratings_base = pd.read_csv(
    #     'movie/ml-100k/ua.base',
    #     sep='\t',
    #     names=r_cols,
    #     encoding='latin-1'
    # )

    # ratings = ratings_base.values.tolist()
    # ratings = [x[:-1] for x in ratings]
    # ratings = list(map(tuple, ratings))

    user = instance.user

    data = MovieUser.objects.all().values_list(
        'user_id',
        'movie_id',
        'point'
    )

    list_data = list(data)
    # list_data += ratings

    Y_data = np.array(list_data)

    rs = CollaborativeFiltering(Y_data, k=2, uuCF=0)
    rs.fit()

    movies_id = rs.get_recommend_movies(
        user_id=user.id
    )

    past_recommend = list(
        MovieRecommend.objects.values_list(
            'movie__id',
            flat=True,
        ).filter(
            user=user,
        )
    )

    for id in past_recommend:
        if id in movies_id:
            movies_id.remove(id)
            continue
        else:
            movie_recommend = MovieRecommend.objects.get(
                user=user,
                movie__id=id,
            )
            movie_recommend.delete()

    if movies_id != []:
        new_movie_recommend = []
        for id in movies_id:
            movie = Movie.objects.get(id=id)

            if not MovieUser.objects.filter(
                user=user,
                movie=movie,
                hidden=True,
            ).exists():
                movie_recommend = MovieRecommend(
                    user=user,
                    movie=movie,
                )
                new_movie_recommend.append(movie_recommend)

        MovieRecommend.objects.bulk_create(
            new_movie_recommend,
        )
