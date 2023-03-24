from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from seat.models import Seat
from showtime.models import Showtime
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import validate_user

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
        for seat_uid in seats_uid:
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
