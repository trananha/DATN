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
    movie_id = data.pop("movie_id", None)

    if (movie_id is None):
        raise ValidationError(
            message=UID_REQUIRED
        )

    movie = Movie.objects.get(id=movie_id)

    showtime = Showtime.objects.filter(
        movie=movie,
    )

    return ShowtimeSerializer(
        instance=showtime,
        many=True,
    ).data
