from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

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

    showtime = data.pop('showtime_uid', None)
    seats_uid = data.pop('seat_uid', '')

    showtime = Showtime.objects.get(
        uid=showtime,
    )

    if seats_uid == '':
        raise ValidationError(SEAT_BOOKED_EMPTY)
    else:
        tickets = []
        seats = seats_uid.split(',')

        for seat_uid in seats:
            seat = Seat.objects.get(
                uid=seat_uid,
                showtime=showtime,
            )

            if seat.is_booked:
                raise ValidationError(SEAT_BOOKED)
            else:
                ticket = Ticket(
                    user=user,
                    seat=seat,
                )

                tickets.append(ticket)

                seat.is_booked = True
                seat.save()

        ticket_booked = Ticket.objects.bulk_create(
            objs=tickets,
        )

        return TicketSerializer(
            instance=ticket_booked,
            many=True,
        ).data


@api_view(['POST'])
@json_response
def cancel_tickets(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    tickets_uid = data.pop('tickets_uid', '')
    many_uid = tickets_uid.split(',')
    step = data.get('step', None)

    for uid in many_uid:
        ticket = Ticket.objects.get(
            uid=uid,
            user=user,
        )

        ticket.seat.is_booked = False
        ticket.seat.save()

        ticket.delete()

    if step==3:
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

    elif step==2:
        movie_id = data.pop("movie_id", None)

        if (movie_id is None):
            raise ValidationError(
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
def create_order_zalopay(request):
    data = request.data.copy()

    total = data.get('total', None)
    if total is None:
        raise ValidationError(
            'Total of ticket must be greater than 0'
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

    data = {}
    for item in result:
        data[item[0]] = item[1]

    return data


@api_view(['GET'])
@json_response
def get_payment_method_zalopay(request):
    return get_banks_support()
