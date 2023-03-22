from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.shortcuts import render

from showtime.models import Showtime
from utils.api_decorator import json_response
from utils.messages import *

from .models import Chair, Seat
from .serializers import SeatSerializer


def create_chair(room, num_column, num_row):
    chairs = []

    for row in range(1, num_row+1):
        for column in range(1, num_column+1):
            column_chr = chr(column+64)

            chair = Chair(
                room=room,
                row_no=row,
                column_no=column,
                name=f'{row}{column_chr}',
            )

            chairs.append(chair)

    room_chairs = Chair.objects.bulk_create(
        chairs
    )


def create_seat(showtime, num_column, num_row):
    room = showtime.room

    seats = []

    chairs = Chair.objects.filter(
        room=room,
    )

    for chair in chairs:
        seat = Seat(
            chair=chair,
            showtime=showtime,
        )

        seats.append(seat)

    showtime_seats = Seat.objects.bulk_create(
        seats
    )


@api_view(['POST'])
@json_response
def get_seats_showtime(request):
    data = request.data.copy()

    showtime_uid = data.get('showtime_uid', None)
    if showtime_uid is None:
        raise ValidationError(UID_REQUIRED)

    showtime = Showtime.objects.get(uid=showtime_uid)

    seats = Seat.objects.filter(
        showtime=showtime,
    )

    return SeatSerializer(
        instance=seats,
        many=True,
    ).data
