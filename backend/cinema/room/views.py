from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from seat.views import create_chair
from branch.models import Branch
from utils.api_decorator import json_response
from utils.validate_input import validate_user
from utils.messages import *

from .models import Room
from .serializers import RoomSerializer


@api_view(['POST'])
@json_response
def create_room(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    room_name = data.pop("name", "")
    branch_name = data.pop("branch_name", "")
    num_column = data.pop("num_column", "")
    num_row = data.pop("num_row", "")

    branch = Branch.get_by_name(
        name=branch_name,
    )

    if Room.objects.filter(
        name=room_name,
        branch=branch,
    ).exists():
        raise ValidationError(ROOM_NAME_EXISTED)
    else:
        room = Room.objects.create(
            name=room_name,
            branch=branch,
            num_column=num_column,
            num_row=num_row,
        )

        branch.num_rooms = branch.num_rooms+1
        branch.save()

        create_chair(
            room=room,
            num_column=num_column,
            num_row=num_row,
        )

        return RoomSerializer(
            instance=room,
            many=False,
        ).data
