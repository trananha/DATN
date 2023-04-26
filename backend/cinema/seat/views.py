from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.shortcuts import render

from showtime.models import Showtime
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import validate_user
from ticket.models import Ticket
from room.models import Room
from room.serializers import RoomSerializer

from .models import Chair, Seat
from .serializers import SeatSerializer, ChairSerializer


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

    seats_uid = data.get('seats_uid', None)

    showtime_uid = data.get('showtime_uid', None)
    if showtime_uid is None:
        raise ValidationError(UID_REQUIRED)

    showtime = Showtime.objects.get(uid=showtime_uid)

    if seats_uid is None:
        seats = Seat.objects.filter(
            showtime=showtime,
        )
    else:
        uids = seats_uid.split(',')

        seats = Seat.objects.filter(
            showtime=showtime,
            uid__in=uids,
        )

    return SeatSerializer(
        instance=seats,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def edit_field_user_in_seat(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    showtime_uid = data.get('showtime_uid', None)
    seats = data.get('seat_uid', '')

    showtime = Showtime.objects.get(uid=showtime_uid)

    past_seats = list(Seat.objects.values_list(
        'uid',
        flat=True,
    ).filter(
        user=user,
        showtime=showtime,
    ))

    curr_seats = seats.split(',')
    for uid in curr_seats:
        if uid in past_seats:
            past_seats.remove(uid)
            continue
        else:
            seat = Seat.objects.get(uid=uid)

            if seat.user is None:
                seat.user = user
                seat.save()
            else:
                raise ValidationError(SEAT_BOOKED)

    for uid in past_seats:
        seat = Seat.objects.get(uid=uid)
        seat.user = None
        seat.save()

    seats = Seat.objects.filter(
        showtime=showtime,
    )

    return SeatSerializer(
        instance=seats,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def cancel_seat(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    showtime_uid = data.get('showtime_uid', None)
    seats = data.get('seat_uid', '')

    showtime = Showtime.objects.get(uid=showtime_uid)

    curr_seats = seats.split(',')
    for uid in curr_seats:
        seat = Seat.objects.get(
            uid=uid,
            showtime=showtime,
        )
        seat.user = None
        seat.save()

    seats = Seat.objects.filter(
        showtime=showtime,
    )

    return SeatSerializer(
        instance=seats,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def get_chairs_room(request):
    data = request.data.copy()

    room_id = data.get('room_id', None)
    if room_id is None:
        raise ValidationError(ID_REQUIRED)

    room = Room.objects.get(id=room_id)

    chairs = Chair.objects.filter(room__id=room_id)

    data = {}
    data['room'] = RoomSerializer(
        instance=room,
        many=False,
    ).data

    data['chair'] = ChairSerializer(
        instance=chairs,
        many=True,
    ).data

    return data


@api_view(['POST'])
@json_response
def edit_chair_info(request):
    data = request.data.copy()

    chair_id = data.get('chair_id', None)
    if chair_id is None:
        raise ValidationError(ID_REQUIRED)

    chair = Chair.objects.get(id=chair_id)

    chair_type = data.get('type', chair.chair_type)
    status = data.get('status', chair.status)

    chair.chair_type = chair_type
    chair.status = status
    chair.save()

    return ChairSerializer(
        instance=chair,
        many=False,
    ).data
