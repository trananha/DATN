from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError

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
    user=request.user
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
