from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from seat.models import Seat
from showtime.models import Showtime
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import validate_user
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

    zalopay_create_order(
        total=100000,
        phone_number=phone_number,
    )
