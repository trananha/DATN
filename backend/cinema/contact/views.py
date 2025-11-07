from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
from django.conf import settings
from django.core.mail import send_mail
from django.template.loader import render_to_string

from utils.enums import Type
from utils.api_decorator import json_response
from utils.validate_input import (
    validate_email,
    validate_user,
)
from utils.messages import *

from .models import Contact
from .serializers import ContactSerializer


@api_view(['POST'])
@json_response
def create_contact(request):
    data = request.data.copy()

    name = data.get('name', None)
    if name is None:
        raise ValidationError(CONTACT_NAME_EMPTY)

    email = data.get('email', None)
    if email is None:
        raise ValidationError(CONTACT_EMAIL_EMPTY)
    validate_email(email=email)

    topic = data.get('topic', None)
    if topic is None:
        raise ValidationError(CONTACT_TOPIC_EMPTY)

    content = data.get('content', None)
    if content is None:
        raise ValidationError(CONTACT_CONTENT_EMPTY)

    contact = Contact.objects.create(
        name=name,
        email=email,
        topic=topic,
        content=content,
    )

    return ContactSerializer(
        instance=contact,
        many=False,
    ).data


@api_view(['GET'])
@json_response
def get_contacts(request):
    user = request.user
    print(user)

    validate_user(
        user=user,
        admin_required=True,
    )

    contacts = Contact.objects.all()

    return ContactSerializer(
        instance=contacts,
        many=True,
    ).data


@api_view(['POST'])
@json_response
def reply_contact(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    contact_id = data.get('id', None)
    if contact_id is None:
        raise ValidationError(ID_REQUIRED)

    contact = Contact.objects.get(
        id=contact_id,
    )

    reply = data.get('reply', None)
    if reply is None:
        raise ValidationError(CONTACT_REPLY_EMPTY)

    name=contact.name
    topic=contact.topic
    email=contact.email
    content=contact.content
    reply=reply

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

    contact.reply = reply
    contact.is_replied = True
    contact.save()

    return ContactSerializer(
        instance=contact,
        many=False
    ).data


@api_view(['POST'])
@json_response
def delete_contact(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    contact_id = data.get('contact_id', None)
    if contact_id is None:
        raise ValidationError(ID_REQUIRED)

    id_list = contact_id.split(',')

    contact = Contact.objects.filter(
        id__in=id_list,
    ).delete()

    return DELETED_SUCCESS
