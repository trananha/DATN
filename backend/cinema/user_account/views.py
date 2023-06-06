from datetime import datetime
from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound, ValidationError
from django.conf import settings
from django.template.loader import render_to_string
import string
import random
from django.core.mail import send_mail

from utils.api_decorator import json_response
from utils.enums import Type
from utils.messages import *
from utils.validate_input import (validate_email, validate_fullname,
                                  validate_nickname, validate_password,
                                  validate_phone_number, validate_user)
from attachment.models import Attachment
from utils.services.firebase_image import upload_image
from utils.enums import Attachment_type

from .models import User
from .serializers import UserSerializer


def get_six_digit_code():
    all_chars = list(string.digits)
    random.shuffle(all_chars)
    code = ''

    for char in all_chars[:6]:
        code += char

    return code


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

@api_view()
@json_response
def get_current_user_info(request):
    user = request.user

    if user.is_authenticated:
        return UserSerializer(
            instance=user,
            many=False,
        ).data
    else:
        raise ValidationError(PLEASE_LOGIN)


@api_view(['POST'])
@json_response
def sign_up(request):
    data = request.data.copy()
    email = data.get('email', None)
    fullname = data.get('full_name', None)
    nickname = data.get('nick_name', fullname)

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
            active=False,
            is_superuser=False,
            is_admin=False,
        )

        code = get_six_digit_code()
        user.activate_code = code
        user.save()

        respond_html = render_to_string(
            '../templates/activate_account.html',
            {
                'code': code,
            }
        )

        message = "Cảm ơn bạn đã đăng kí tài khoản tại BKU CINEMA!\nVui lòng sử dụng mã xác thực bên dưới để kích hoạt tài khoản:\n{}\nNếu bạn không đăng kí tài khoản tại BKU CINEMA, vui lòng bỏ qua email này."\
        .format(
            code,
        )

        email_from = settings.EMAIL_HOST_USER

        recipient_list = [email]

        send_mail(
            subject=Type.ACTIVATE,
            message=message,
            from_email=email_from,
            recipient_list=recipient_list,
            html_message=respond_html,
        )

        return UserSerializer(
            instance=user,
            many=False,
        ).data


@api_view(['POST'])
@json_response
def edit_user_info(request):
    exist_user = request.user
    validate_user(user=exist_user)

    data = request.data.copy()

    fullname = data.get('full_name', exist_user.full_name)
    nickname = data.get('nick_name', exist_user.nick_name)
    phone = data.get('phone', exist_user.phone)
    address = data.get('address', exist_user.address)
    birthday = data.get('birthday', exist_user.birthday)

    validate_fullname(full_name=fullname)
    validate_nickname(nick_name=nickname)

    if phone is not None:
        validate_phone_number(phone_number=phone)

    if birthday != exist_user.birthday:
        day, month, year = birthday.split('-')
        birthday = datetime.date(
            year=int(year),
            month=int(month),
            day=int(day),
        )

    exist_user.full_name = fullname
    exist_user.nick_name = nickname
    exist_user.phone = phone
    exist_user.address = address
    exist_user.birthday = birthday
    exist_user.save()

    return UserSerializer(
        instance=exist_user,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def set_avatar(request):
    data = request.POST.copy()

    user = request.user
    file = request.FILES.pop('file')[0]

    file_name = '{}.{}.{}'.format(file.name, datetime.now().date(), datetime.now().time())

    url = upload_image(
        file_name=file_name,
        file=file,
        poster=False,
    )

    new_attachment = Attachment.objects.create(
        file_name=file_name,
        display_name=file.name,
        file_path=url,
        **data,
        user=user,
        type=Attachment_type.AVATAR,
    )

    user.avatar = new_attachment
    user.save()

    return UserSerializer(
        instance=user,
        many=False,
    ).data


@api_view(['POST'])
@json_response
def activate(request):
    data = request.data.copy()
    email = data.get('email', None)
    code = data.get('code', None)
    password = data.get('password', None)

    validate_password(password=password)

    user = User.get_user(email=email)

    if user.active:
        raise ValidationError(ACCOUNT_ACTIVE)

    if code is None:
        raise ValidationError(ACTIVATE_CODE_EMPTY)

    if code == user.activate_code:
        user.active = True
        user.activate_code = None

        user.password = password
        user.set_password(password)
        user.save()

        return UserSerializer(
            instance=user,
            many=False,
        ).data
    else:
        raise ValidationError(ACTIVATE_CODE_WRONG)
