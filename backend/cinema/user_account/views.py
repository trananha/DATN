from datetime import datetime
from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound, ValidationError
from django.core.files.storage import FileSystemStorage

from utils.api_decorator import json_response
from utils.enums import Type
from utils.messages import (
    ACCOUNT_ACTIVE,
    ACCOUNT_NOT_ACTIVE,
    NOT_FOUND_USER,
    NOT_SAME_PASSWORD,
    WRONG_PASSWORD,
    PLEASE_LOGIN,
)
# from utils.send_email import send_email
from utils.validate_input import (validate_email, validate_fullname,
                                  validate_nickname, validate_password,
                                  validate_phone_number, validate_user)
from utils.enums import Attachment_type
from attachment.serializers import AttachmentSerializer

from attachment.models import Attachment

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

        user.set_password(password)
        user.save()

        # send_email(
        #     user=user,
        #     type_email=Type.ACTIVATE,
        # )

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

    file_storage = FileSystemStorage(location='../../frontend/public/image/')
    fname = file_storage.save(file.name, file)
    file_name = f"{file.name}{datetime.now()}"

    new_attachment = Attachment.objects.create(
        file_name=file_name,
        display_name=file.name,
        file_path='{}{}'.format('/image', file_storage.url(fname)),
        **data,
        user=user,
    )

    user.avatar = new_attachment
    user.save()

    return UserSerializer(
        instance=user,
        many=False,
    ).data
