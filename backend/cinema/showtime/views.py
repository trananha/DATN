import datetime
from django.shortcuts import render
from django.forms import ValidationError
from rest_framework.decorators import api_view

from movie.models import Movie
from utils.api_decorator import json_response
from utils.messages import UID_REQUIRED

from .models import Showtime
from .serializers import ShowtimeSerializer


@api_view(['GET'])
@json_response
def get_showtime_of_a_movie(request):
    data = request.data.copy()
    movie_uid = data.pop("movie_uid", None)

    if (movie_uid is None):
        raise ValidationError(
            message=UID_REQUIRED
        )

    try:
        movie = Movie.objects.get(uid=movie_uid)
    except Movie.DoesNotExist:
        return None

    showtime = Showtime.objects.filter(
        movie=movie,
    )

    return ShowtimeSerializer(
        instance=showtime,
        many=True,
    ).data
