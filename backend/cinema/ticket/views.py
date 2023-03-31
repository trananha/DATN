from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
from django.db.models import Prefetch

from seat.models import Seat
from seat.serializers import SeatSerializer
from showtime.models import Showtime
from showtime.serializers import ShowtimeSerializer
from movie.models import Movie
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import *
from utils.services.zalopay import *

from .models import Ticket
from .serializers import TicketSerializer


@api_view(['POST'])
@json_response
def create_ticket(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    showtime_uid = data.pop('showtime_uid', None)
    seats_uid = data.pop('seat_uid', '')

    showtime = Showtime.objects.get(
        uid=showtime_uid,
    )

    if seats_uid == '':
        raise ValidationError(SEAT_BOOKED_EMPTY)
    else:
        uids = seats_uid.split(',')
        seats = Seat.objects.filter(
            uid__in=uids,
            showtime=showtime,
        )

        for seat in seats:
            if seat.user != None:
                raise ValidationError(SEAT_BOOKED)
            else:
                seat.user = user
                seat.save()

        ticket_booked = Ticket.objects.create(
            seat=seats_uid,
            user=user,
            movie_name=showtime.movie.name,
        )

        data = {}
        data['ticket'] = TicketSerializer(
            instance=ticket_booked,
            many=False,
        ).data

        data['showtime'] = ShowtimeSerializer(
            instance=showtime,
            many=False,
        ).data

        seats_uid = ticket_booked.seat.split(',')
        seats = Seat.objects.filter(
            uid__in=seats_uid,
        )

        data['seat'] = SeatSerializer(
            instance=seats,
            many=True,
        ).data

        return data


@api_view(['POST'])
@json_response
def create_order_zalopay(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    seats = data.get('seat_uid', '')
    if seats == '':
        raise ValidationError(SEAT_BOOKED_EMPTY)

    seats_uid = seats.split(',')
    seats = Seat.objects.filter(uid__in=seats_uid)

    for seat in seats:
        if seat.user is not None:
            raise ValidationError(SEAT_BOOKED)

    tickets = []
    for seat in seats:
        seat.user = user
        seat.save()

        ticket = Ticket(
            user=user,
            seat=seat,
        )

        tickets.append(ticket)

    ticket_booked = Ticket.objects.bulk_create(
        objs=tickets,
    )

    total = data.get('total', None)
    if (total is None) or (int(total) < 0):
        raise ValidationError(
            'Total of ticket must be greater than or equal to 0'
        )

    code = data.get('code', None)
    if code is None:
        raise ValidationError(
            'Code must be zalopayapp, CC or bank code'
        )

    phone_number = data.get('phone_number', None)
    validate_phone_number(phone_number=phone_number)

    result = zalopay_create_order(
        total=total,
        phone_number=phone_number,
        code=code,
    )

    return result


@api_view(['GET'])
@json_response
def get_payment_method_zalopay(request):
    return callback(app_trans_id="230329_3350")


@api_view(['GET'])
@json_response
def get_tickets(request):
    user = request.user
    validate_user(user=user)

    tickets = Ticket.objects.filter(
        user=user,
    )

    return TicketSerializer(
        instance=tickets,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def get_ticket_detail(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    uid = data.get('uid', None)
    if uid is None:
        raise ValidationError(UID_REQUIRED)

    ticket = Ticket.objects.get(
        uid=uid,
        user=user,
    )

    data = {}
    data['ticket'] = TicketSerializer(
        instance=ticket,
        many=False,
    ).data

    seats_uid = ticket.seat.split(',')

    seats = Seat.objects.filter(
        uid__in=seats_uid,
    )

    data['seat'] = SeatSerializer(
        instance=seats,
        many=True,
    ).data

    data['showtime'] = ShowtimeSerializer(
        instance=seats[0].showtime,
        many=False,
    ).data

    return data


@api_view(['POST'])
@json_response
def accept_ticket_payment(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    uid = data.get('uid', None)
    if uid is None:
        raise ValidationError(UID_REQUIRED)

    ticket = Ticket.objects.get(
        uid=uid,
    )
    ticket.paid = True
    ticket.save()

    data = {}
    data['ticket'] = TicketSerializer(
        instance=ticket,
        many=False,
    ).data

    seats_uid = ticket.seat.split(',')

    seats = Seat.objects.filter(
        uid__in=seats_uid,
    )

    data['seat'] = SeatSerializer(
        instance=seats,
        many=True,
    ).data

    data['showtime'] = ShowtimeSerializer(
        instance=seats[0].showtime,
        many=False,
    ).data

    return data


@api_view(['GET'])
@json_response
def get_tickets_not_accepted(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    tickets = Ticket.objects.filter(
        paid=False,
    )

    return TicketSerializer(
        instance=tickets,
        many=True,
    ).data
