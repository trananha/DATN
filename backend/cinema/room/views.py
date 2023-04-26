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

    room_name = data.get("name", "")
    branch_id = data.get("branch_id", "")
    num_column = int(data.get("num_column", ""))
    num_row = int(data.get("num_row", ""))

    branch = Branch.get_by_id(
        id=branch_id,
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


@api_view(['POST'])
@json_response
def get_rooms_branch(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    branch_id = data.get("branch_id", "")

    branch = Branch.get_by_id(
        id=branch_id,
    )

    rooms = Room.objects.filter(
        branch=branch,
    )

    return RoomSerializer(
        instance=rooms,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def get_room_info(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    id = data.get("room_id", "")

    room = Room.objects.get(id=int(id))

    return RoomSerializer(
        instance=room,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def edit_room_info(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    id = data.get('room_id', None)
    if id is None:
        raise ValidationError(ID_REQUIRED)

    room = Room.objects.get(id=int(id))

    name = data.get("name", room.name)
    num_column = int(data.get('num_column', room.num_column))
    num_row = int(data.get('num_column', room.num_row))

    room.name = name
    room.num_column = num_column
    room.num_row = num_row
    room.save()

    return RoomSerializer(
        instance=room,
        many=False,
    ).data
