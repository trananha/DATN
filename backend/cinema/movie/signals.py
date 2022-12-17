from django.db.models.signals import post_save
from django.dispatch import receiver
import numpy as np
from numpy import core

from utils.filtering import CF
from user_account.models import User

from .models import MovieRating, Movie


# @receiver(post_save, sender=MovieRating)
# def save_movie_rating(sender, instance, **kwargs):
#     data = sender.objects.all().values_list(
#         'user_id',
#         'movie_id',
#         'point'
#     )

#     list_data = list(data)

#     _data = [list(element) for element in list_data]

#     Y_data = np.array(_data)

#     n_items = Movie.objects.all().count()
#     n_users = User.objects.filter(
#         is_superuser=False,
#         is_admin=False,
#     ).count()

#     rs = CF(Y_data, k=2, number_items=n_items, number_users=n_users)
#     rs.fit()

#     rs.print_recommendation()
