from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np

from utils.filtering import CF
from user_account.models import User

from .models import MovieRating, Movie


@receiver(post_save, sender=MovieRating)
def save_movie_rating(sender, instance, **kwargs):
    _data = MovieRating.objects.all().values_list(
        'user_id',
        'movie_id',
        'point'
    )

    data = np.array(list(_data))

    Y_data = np.asarray(data)

    n_items = Movie.objects.all().count()
    n_users = User.objects.filter(
        is_superuser=False,
        is_admin=False,
    ).count()

    rs = CF(Y_data, k=2, number_items=n_items, number_users=n_users)
    rs.fit()

    # rs.print_recommendation()

    # print(Y_data)
