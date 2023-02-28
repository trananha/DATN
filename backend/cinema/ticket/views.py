from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from room.models import Room
from seat.models import (Seat, Chair,)
from branch.models import Branch
from showtime.models import Showtime
from utils.api_decorator import json_response
from utils.messages import *
from utils.validate_input import validate_user

from .models import (Ticket,)
from .serializers import TicketSerializer


@api_view(['POST'])
@json_response
def create_ticket(request):
    user = request.user
    validate_user(user=user)

    data = request.data.copy()

    branch_name = data.pop('branch_name', None)
    showtime = data.pop('showtime_uid', None)
    chair_id = data.pop('chair_id', None)

    branch = Branch.get_by_name(
        name=branch_name,
    )

    showtime = Showtime.objects.get(
        uid=showtime,
        room__branch=branch,
    )

    chair = Chair.objects.get(
        id=chair_id,
    )

    seat, created = Seat.objects.get_or_create(
        chair=chair,
        showtime=showtime,
    )

    if seat.is_booked:
        raise ValidationError(SEAT_BOOKED)
    else:
        seat.is_booked = True
        seat.save()

        ticket = Ticket.objects.create(
            user=user,
            seat=seat,
        )

        return TicketSerializer(
            instance=ticket,
            many=False,
        ).data
