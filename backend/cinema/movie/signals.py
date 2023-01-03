from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np
from numpy import core
import pandas as pd

from utils.filtering import CF
from user_account.models import User

from .models import MovieRating, Movie


@receiver(post_save, sender=MovieRating)
def save_movie_rating(sender, instance, **kwargs):
    data = sender.objects.all().values_list(
        'user_id',
        'movie_id',
        'point'
    )

    list_data = list(data)

    Y_data = np.array(list_data)

    rs = CF(Y_data, k = 2, uuCF = 0)
    rs.fit()

    # rs.print_recommendation()
