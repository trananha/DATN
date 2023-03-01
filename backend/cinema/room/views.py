from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound, ValidationError

from branch.models import Branch
from utils.api_decorator import json_response
from utils.validate_input import validate_user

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
    branch_name = data.pop("branch", "")
    num_column = data.pop("num_column", "")
    num_row = data.pop("num_row", "")

    branch = Branch.get_by_name(
        name=branch_name,
    )

    room = Room.objects.create(
        name=room_name,
        branch=branch,
        num_column=num_column,
        num_row=num_row,
    )

    data = RoomSerializer(
        instance=room,
        many=False,
    ).data

    return data
