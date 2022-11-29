from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from datetime import datetime, timedelta

from utils.api_decorator import json_response
# from utils.send_email import send_email
from utils.enums import Type
from utils.validate_input import validate_email, validate_password
from utils.messages import *
from user_account.models import User

from .models import UserActivation, UserDeviceToken, ResetPassword
from .serializers import UserDeviceTokenSerialier


@api_view(['POST'])
@json_response
def log_in(request):
    data = request.data.copy()
    email = data.get('email', None)
    password = data.get('password', None)

    validate_email(email=email)

    user = User.get_user(email=email) 

    # if (not user.active):
    #     raise ValidationError(ACCOUNT_NOT_ACTIVE)

    # if (not user.check_password(password)):
    #     raise ValidationError(WRONG_PASSWORD)

    if password != user.password:
        raise ValidationError(WRONG_PASSWORD)
    
    refresh = TokenObtainPairSerializer.get_token(user)
    UserDeviceToken.objects.filter(author=user).update(active=False)

    device_token = UserDeviceToken.objects.create(
        author=user,
        token=refresh.access_token,
        active=True,
    )
    
    return UserDeviceTokenSerialier(
        instance=device_token,
        many=False
    ).data


@api_view(['PUT'])
@json_response
def log_out(request):
    token = UserDeviceToken.objects.get(token=request.auth)
    token.active = False
    token.deactivated_at = datetime.now()
    token.save()

    return True
