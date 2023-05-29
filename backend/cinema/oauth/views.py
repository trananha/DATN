from __future__ import unicode_literals

from django.contrib.auth import authenticate
from django.utils.six import text_type
from django.utils.translation import gettext_lazy as _
from rest_framework import serializers

from .virtualenv.rest_framework_simplejwt.exceptions import TokenError
from .virtualenv.rest_framework_simplejwt.settings import api_settings
from .virtualenv.rest_framework_simplejwt.state import User
from .virtualenv.rest_framework_simplejwt.tokens import RefreshToken, SlidingToken
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
# from simplejwt_serializers import TokenObtainPairSerializer
from datetime import datetime, timedelta

from utils.api_decorator import json_response
from utils.enums import Type
from utils.validate_input import validate_email, validate_password
from utils.messages import *
from user_account.models import User

from .models import UserActivation, UserDeviceToken, ResetPassword
from .serializers import UserDeviceTokenSerialier


# restframework_simplejwt serializers
class PasswordField(serializers.CharField):
    def __init__(self, *args, **kwargs):
        kwargs.setdefault('style', {})

        kwargs['style']['input_type'] = 'password'
        kwargs['write_only'] = True

        super(PasswordField, self).__init__(*args, **kwargs)


class TokenObtainSerializer(serializers.Serializer):
    username_field = User.USERNAME_FIELD

    def __init__(self, *args, **kwargs):
        super(TokenObtainSerializer, self).__init__(*args, **kwargs)

        self.fields[self.username_field] = serializers.CharField()
        self.fields['password'] = PasswordField()

    def validate(self, attrs):
        self.user = authenticate(**{
            self.username_field: attrs[self.username_field],
            'password': attrs['password'],
        })

        # Prior to Django 1.10, inactive users could be authenticated with the
        # default `ModelBackend`.  As of Django 1.10, the `ModelBackend`
        # prevents inactive users from authenticating.  App designers can still
        # allow inactive users to authenticate by opting for the new
        # `AllowAllUsersModelBackend`.  However, we explicitly prevent inactive
        # users from authenticating to enforce a reasonable policy and provide
        # sensible backwards compatibility with older Django versions.
        if self.user is None or not self.user.is_active:
            raise serializers.ValidationError(
                _('No active account found with the given credentials'),
            )

        return {}

    @classmethod
    def get_token(cls, user):
        return cls.token_class.for_user(user)


class TokenObtainPairSerializer(TokenObtainSerializer):
    token_class = RefreshToken

    def validate(self, attrs):
        data = super(TokenObtainPairSerializer, self).validate(attrs)

        refresh = RefreshToken.for_user(self.user)

        data['refresh'] = text_type(refresh)
        data['access'] = text_type(refresh.access_token)

        return data


class TokenObtainSlidingSerializer(TokenObtainSerializer):
    def validate(self, attrs):
        data = super(TokenObtainSlidingSerializer, self).validate(attrs)

        data['token'] = text_type(SlidingToken.for_user(self.user))

        return data


class TokenRefreshSerializer(serializers.Serializer):
    refresh = serializers.CharField()

    def validate(self, attrs):
        try:
            refresh = RefreshToken(attrs['refresh'])
        except TokenError as e:
            raise serializers.ValidationError(e.args[0])

        data = {'access': text_type(refresh.access_token)}

        if api_settings.ROTATE_REFRESH_TOKENS:
            if api_settings.BLACKLIST_AFTER_ROTATION:
                try:
                    # Attempt to blacklist the given refresh token
                    refresh.blacklist()
                except AttributeError:
                    # If blacklist app not installed, `blacklist` method will
                    # not be present
                    pass

            refresh.set_jti()
            refresh.set_exp()

            data['refresh'] = text_type(refresh)

        return data


class TokenRefreshSlidingSerializer(serializers.Serializer):
    token = serializers.CharField()

    def validate(self, attrs):
        try:
            token = SlidingToken(attrs['token'])
            # Check that the timestamp in the "refresh_exp" claim has not
            # passed
            token.check_exp(api_settings.SLIDING_TOKEN_REFRESH_EXP_CLAIM)
        except TokenError as e:
            raise serializers.ValidationError(e.args[0])

        # Update the "exp" claim
        token.set_exp()

        return {'token': text_type(token)}


@api_view(['POST'])
@json_response
def log_in(request):
    data = request.data.copy()
    email = data.get('email', None)
    password = data.get('password', None)

    validate_email(email=email)

    user = User.get_user(email=email) 

    if (not user.active):
        raise ValidationError(ACCOUNT_NOT_ACTIVE)

    if (not user.check_password(password)):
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
