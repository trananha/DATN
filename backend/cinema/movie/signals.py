from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np

from utils.filtering import CollaborativeFiltering

from .models import MovieUser, MovieRecommend, Movie


@receiver(
    post_save,
    sender=MovieUser,
)
def update_recommended_movie(sender, instance, **kwargs):
    user = instance.user

    data = MovieUser.objects.all().values_list(
        'user_id',
        'movie_id',
        'point'
    )

    list_data = list(data)

    Y_data = np.array(list_data)

    rs = CollaborativeFiltering(Y_data, k=2, uuCF=0)
    rs.fit()

    movies_id = rs.get_recommend_movies(
        user_id=user.id
    )

    curr_recommend = list(
        MovieRecommend.objects.filter(
            user=user,
        ).values_list(
            'movie__id',
            flat=True,
        )
    )

    movie_recommend = []
    for id in movies_id:
        movie = Movie.objects.get(id=id)

        if MovieRecommend.objects.filter(
            user=user,
            movie=movie,
        ).exists:
            continue
        else:
            recommend = MovieRecommend(
                user=user,
                movie=movie,
            )

            movie_recommend.append(recommend)

        curr_recommend.remove(id)

    MovieRecommend.objects.bulk_create(
        objs=movie_recommend,
    )

    if len(curr_recommend) > 0:
        for id in curr_recommend:
            instance = MovieRecommend.objects.get(
                user=user,
                movie__id=id,
            )
            instance.delete()
