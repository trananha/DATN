from datetime import datetime

from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound, ValidationError
from utils.api_decorator import json_response
from utils.enums import Type
from utils.messages import (
    ACCOUNT_ACTIVE,
    ACCOUNT_NOT_ACTIVE,
    NOT_FOUND_USER,
    NOT_SAME_PASSWORD,
    WRONG_PASSWORD,
)
# from utils.send_email import send_email
from utils.validate_input import (validate_email, validate_fullname,
                                  validate_nickname, validate_password,
                                  validate_phone_number)

from .models import User
from .serializers import UserSerializer


@api_view()
@json_response
def get_user_info(request):
    user_email = request.GET.get('user_email', None)
    user = request.user

    user = User.get_user(email=user_email)

    data = UserSerializer(
        instance=user,
        many=False,
    ).data

    return data


@api_view(['POST'])
@json_response
def sign_up(request):
    data = request.data.copy()
    email = data.get('email', None)
    fullname = data.get('full_name', None)
    nickname = data.get('nick_name', fullname)
    password = data.get('password', None)

    validate_email(email=email)
    validate_fullname(full_name=fullname)
    validate_nickname(nick_name=nickname)

    try:
        exist_user = User.get_user(email=email)
        if (exist_user.active):
            raise ValidationError(ACCOUNT_ACTIVE)
        else:
            raise ValidationError(ACCOUNT_NOT_ACTIVE)
    except NotFound:
        username = email.split('@')[0]
        user = User.objects.create(
            email=email,
            username=username,
            full_name=fullname,
            nick_name=nickname,
            active=True,
            password=password,
            is_superuser=False,
            is_admin=False,
        )

        # send_email(
        #     user=user,
        #     type_email=Type.ACTIVATE,
        # )

        return UserSerializer(
            instance=user,
            many=False,
        ).data


@api_view(['PUT'])
@json_response
def edit_profile(request):
    user = request.user

    phone_number = request.POST.get('phone_number', user.phone_number)
    full_name = request.POST.get('full_name', user.full_name)
    nick_name = request.POST.get('nick_name', user.nick_name)

    validate_phone_number(phone_number=phone_number)
    validate_fullname(full_name=full_name)
    validate_nickname(nick_name=nick_name)

    user.phone_number = phone_number
    user.full_name = full_name
    user.nick_name = nick_name
    user.quote = request.POST.get('quote', user.quote)
    user.gender = request.POST.get('gender', user.gender)
    user.updated_at = datetime.now()
    user.save()

    return UserSerializer(
        instance=user,
        many=False
    ).data


@api_view(['PUT'])
@json_response
def change_password(request):
    user = request.user
    current_password = request.POST.get('current_password', None)
    new_password = request.POST.get('new_password', None)
    new_password_again = request.POST.get('new_password_again', None)

    validate_password(new_password)

    if not user.check_password(current_password):
        raise ValidationError(WRONG_PASSWORD)

    if new_password != new_password_again:
        raise ValidationError(NOT_SAME_PASSWORD)

    user.set_password(new_password)
    user.save()

    return UserSerializer(
        instance=user,
        many=False
    ).data
