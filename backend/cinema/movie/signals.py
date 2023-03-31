from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np

from utils.filtering import CollaborativeFiltering

from .models import MovieUser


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

    recommend = ' '.join(str(id) for id in movies_id)

    user.recommend = recommend
    user.save()
