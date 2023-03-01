from datetime import datetime

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from user_account.models import User
from utils.exceptions import AuthenticationFailed

from .models import UserDeviceToken


class ManagementLoginToken(TokenObtainPairSerializer):

    @staticmethod
    def check_can_login_user(user: User, username: str, password: str):
        if (user.is_active == False):
            raise AuthenticationFailed(message_code='NEED_ACTIVATED')

        if (user.locked == True) or not (user.check_password(password)):
            raise AuthenticationFailed(
                message_code='INVALID_USERNAME_OR_PASSWORD'
            )

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['username'] = str(user.username)
        return token

    @classmethod
    def generate_login_token(cls, request, user: User, device_type: str, device_token: str = "", device_id: str = "", device_model: str = ""):

        # Generate new jwt token
        refresh_token = cls.get_token(user)
        jwt_token = {
            'refresh_token': str(refresh_token),
            'access_token': str(refresh_token.access_token),
        }

        # Deactivation old device tokens
        UserDeviceToken.deactive_old_user_device(
            user=user,
            device_type=device_type,
            device_id=device_id,
        )

        # Create new device token
        user_agent = request.META.get('HTTP_USER_AGENT', None)

        UserDeviceToken.objects.create(
            token=jwt_token['access_token'],
            user=user,
            device_type=device_type,
            device_token=device_token,
            device_id=device_id,
            device_model=device_model,
            user_agent=user_agent,
            active=True,
        )

        return {'token': jwt_token}

    @classmethod
    def check_login_token(cls, token):
        device_token = UserDeviceToken.get_by_token(token=token)

        if not device_token.active or (device_token.expired_at < datetime.now()):
            raise AuthenticationFailed(
                message_code='INVALID_OR_EXPIRED_TOKEN'
            )

    @classmethod
    def deactive_login_token(cls, token):
        device_token = UserDeviceToken.get_by_token(token=token)
        device_token.deactive()
