from datetime import datetime
from rest_framework.decorators import api_view
from rest_framework.exceptions import NotFound, ValidationError
from django.core.files.storage import FileSystemStorage
from django.conf import settings
from django.core.mail import send_mail
from django.template.loader import render_to_string
import string
import random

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
from utils.validate_input import (validate_email, validate_fullname,
                                  validate_nickname, validate_password,
                                  validate_phone_number, validate_user)

from user_account.models import User
from user_account.serializers import UserSerializer


def send_contact_reply(name, topic, email, content, reply):
    respond_html = render_to_string(
        '../templates/reply_contact.html',
        {
            'name': name,
            'topic': topic,
            'reply': reply,
            'content': content,
        }
    )

    message = "Xin chào {},\nCảm ơn bạn đã gửi liên hệ đến BKU CINEMA.\nVề {},\n{}\nChúc bạn một ngày tốt lành!"\
    .format(
        name,
        topic,
        reply,
    )

    email_from = settings.EMAIL_HOST_USER

    recipient_list = [email]

    send_mail(
        subject=Type.CONTACT_REPLY,
        message=message,
        from_email=email_from,
        recipient_list=recipient_list,
        html_message=respond_html,
    )


def send_activate_account(email, code):
    respond_html = render_to_string(
        '../templates/activate_account.html',
        {
            'code': code,
        }
    )

    message = "Xin chào {},\nCảm ơn bạn đã đăng kí tài khoản tại BKU CINEMA!\nVui lòng sử dụng mã xác thực bên dưới để kích hoạt tài khoản:\n{}\nNếu bạn không đăng kí tài khoản tại BKU CINEMA, vui lòng bỏ qua email này."\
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
