from rest_framework import status

from .base import BaseException


class ValidationError(BaseException):
    STATUS_CODE = status.HTTP_400_BAD_REQUEST
    DEFAULT_MESSAGE_CODE = 'VALIDATION_ERROR'


class ParseError(BaseException):
    STATUS_CODE = status.HTTP_400_BAD_REQUEST
    DEFAULT_MESSAGE_CODE = 'PARSE_ERROR'


class AuthenticationFailed(BaseException):
    STATUS_CODE = status.HTTP_401_UNAUTHORIZED
    DEFAULT_MESSAGE_CODE = 'AUTHENTICATION_FAILED'


class NotAuthenticated(BaseException):
    STATUS_CODE = status.HTTP_401_UNAUTHORIZED
    DEFAULT_MESSAGE_CODE = 'NOT_AUTHENTICATED'


class NotFound(BaseException):
    STATUS_CODE = status.HTTP_404_NOT_FOUND
    DEFAULT_MESSAGE_CODE = 'NOT_FOUND'


class PermissionDenied(BaseException):
    STATUS_CODE = status.HTTP_403_FORBIDDEN
    DEFAULT_MESSAGE_CODE = 'PERMISSION_DENIED'
