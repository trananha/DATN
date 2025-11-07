import datetime
from datetime import timedelta
from django.forms import ValidationError
from rest_framework.decorators import api_view

from branch.models import Branch
from movie.models import Movie
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import validate_user
from utils.scheduling import scheduling
from branch.serializers import BranchSerializer
from ticket.models import Ticket

from .models import Showtime
from .serializers import ShowtimeSerializer


@api_view(['POST'])
@json_response
def create_showtime(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    movies = data.get('movies', [])
    for id in movies:
        movie = Movie.get_by_id(id=id)
        movie.is_published = True
        movie.save()

    date = data.get('date', None)
    s_date, e_date = date.split(',')

    # Check if date is in the future
    day, month, year = s_date.split('-')
    start_date = datetime.datetime(
                    int(year),
                    int(month),
                    int(day)
                ).date()

    day, month, year = e_date.split('-')
    end_date = datetime.datetime(
                    int(year),
                    int(month),
                    int(day)
                ).date()

    if end_date < start_date:
        return ValidationError(START_END_DATE)

    num_days = end_date-start_date+timedelta(days=1)
    days = num_days.days

    if days > 7:
        return ValidationError(DURATION_TOO_LONG)

    branch_id = data.get('branch_id', None)
    if branch_id is None:
        return ValidationError(ID_REQUIRED)

    data = scheduling(
        days=num_days.days,
        movies_id=movies,
        start_date=start_date,
        end_date=end_date,
        branch_id=branch_id.split(','),
    )

    return data


@api_view(['GET'])
@json_response
def get_list_showtime(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    showtimes = Showtime.objects.filter(
        deleted=False,
    )

    return ShowtimeSerializer(
        instance=showtimes,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def get_showtime_of_a_movie_today(request):
    data = request.data.copy()
    movie_id = data.pop("movie_id", None)

    if (movie_id is None):
        return ValidationError(
            message=ID_REQUIRED
        )

    movie = Movie.objects.get(id=int(movie_id))

    showtime = Showtime.objects.filter(
        movie=movie,
        date=datetime.datetime.now().date(),
    )

    return ShowtimeSerializer(
        instance=showtime,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def filter_showtime_of_a_movie(request):
    data = request.data.copy()

    movie_id = data.pop("movie_id", None)
    branch_id = data.pop("branch_id", None)
    date = data.pop("date", None)

    if (movie_id is None):
        return ValidationError(
            message=ID_REQUIRED
        )

    movie = Movie.get_by_id(id=int(movie_id))

    if branch_id is None:
        if date is None:
            showtime = Showtime.objects.filter(
                movie=movie,
                date=datetime.datetime.now().date(),
            )

        else:
            day, month, year = date.split("-")

            showtime = Showtime.objects.filter(
                movie=movie,
                date=datetime.datetime(
                    int(year),
                    int(month),
                    int(day)
                ).date(),
            )

    else:
        branch = Branch.get_by_id(id=branch_id)

        if date is None:
            showtime = Showtime.objects.filter(
                movie=movie,
                room__branch=branch,
            )

        else:
            day, month, year = date.split("-")

            showtime = Showtime.objects.filter(
                movie=movie,
                room__branch=branch,
                date=datetime.datetime(
                    int(year),
                    int(month),
                    int(day)
                ).date(),
            )

    return ShowtimeSerializer(
        instance=showtime,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def get_showtimes_in_a_date(request):
    data = request.data.copy()

    date = data.get("date", None)
    data_branch_id = data.get("branch_id", None)

    if data_branch_id is None:
        branch_id = 1
    else:
        branch_id = int(data_branch_id)

    branch = Branch.objects.get(id=branch_id)

    if date is None:
        showtime = Showtime.objects.filter(
            date=datetime.datetime.now().date(),
            room__branch=branch,
        )

    else:
        day, month, year = date.split("-")

        showtime = Showtime.objects.filter(
            room__branch=branch,
            date=datetime.datetime(
                int(year),
                int(month),
                int(day)
            ).date(),
        )

    data = {}
    data['showtime'] = ShowtimeSerializer(
        instance=showtime,
        many=True,
    ).data

    data['branch'] = BranchSerializer(
        instance=branch,
        many=False,
    ).data

    return data

@api_view(['POST'])
@json_response
def edit_showtime(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    showtime_uid = data.get('uid', None)
    if showtime_uid is None:
        return ValidationError(UID_REQUIRED)

    showtime = Showtime.objects.get(uid=showtime_uid)

    movie_id = data.get('movie_id', None)
    if movie_id is None:
        movie = showtime.movie
    else:
        movie = Movie.get_by_id(id=movie_id)

    # Change time of showtime
    # show_time = data.get('time', None)
    # if show_time is None:
    #     _time = showtime.show_time
    # else:
    #     hour, minute = show_time.split(':')
    #     hour = int(hour)
    #     minute = int(minute)
    #     validate_time(
    #         hour=hour,
    #         minute=minute,
    #     )
    #     _time = datetime.time(hour, minute, 0)

    # showtime.show_time = _time
    showtime.movie = movie
    showtime.save()

    return ShowtimeSerializer(
        instance=showtime,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def delete_showtime(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    showtime_uid = data.get('uid', None)
    if showtime_uid is None:
        return ValidationError(UID_REQUIRED)

    showtime = Showtime.objects.get(uid=showtime_uid)

    if Ticket.objects.filter(
        showtime=showtime,
    ).exists():
        return ValidationError(SHOWTIME_HAD_TICKET_SOLD)
    else:
        showtime.delete()
        return DELETED_SUCCESS
