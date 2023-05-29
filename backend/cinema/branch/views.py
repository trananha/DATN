from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from utils.api_decorator import json_response
from utils.validate_input import (
    validate_user,
    validate_phone_number,
)

from .models import Branch
from .serializers import BranchSerializer


@api_view(['POST'])
@json_response
def create_branch(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    branch_name = data.pop("name", "")
    address = data.pop("address", "")

    phone_number = data.pop("phone_number", None)
    validate_phone_number(phone_number=phone_number)

    branch = Branch.objects.create(
        name=branch_name,
        address=address,
        phone_number=phone_number,
    )

    return BranchSerializer(
        instance=branch,
        many=False,
    ).data

@api_view(['POST'])
@json_response
def edit_branch(request):
    user = request.user
    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    branch = Branch.get_by_name(
        name=branch_name,
    )

    branch_name = data.get("name", branch.name)
    address = data.get("address", branch.address)

    phone_number = data.get("phone_number", None)
    validate_phone_number(phone_number=phone_number)

    if phone_number is not None:
        validate_phone_number(phone_number=phone_number)
        branch.phone_number = phone_number

    branch.name = branch_name
    branch.address = address
    branch.save()

    return BranchSerializer(
        instance=branch,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def get_info_branch(request):
    data = request.data.copy()

    branch_id = int(data.get('id', ''))

    branch = Branch.get_by_id(
        id=branch_id,
    )

    return BranchSerializer(
        instance=branch,
        many=False,
    ).data


@api_view(['GET'])
@json_response
def get_all_branches(request):
    branches = Branch.objects.all()

    return BranchSerializer(
        instance=branches,
        many=True,
    ).data
