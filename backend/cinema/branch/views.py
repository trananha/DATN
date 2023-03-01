from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

from utils.api_decorator import json_response
from utils.validate_input import validate_user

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

    branch = Branch.objects.create(
        name=branch_name,
        address=address,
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

    branch_name = data.pop("name", "")
    address = data.pop("address", "")

    branch = Branch.get_by_name(
        name=branch_name,
    )

    branch.address = address
    branch.save()

    return BranchSerializer(
        instance=branch,
        many=False,
    ).data
