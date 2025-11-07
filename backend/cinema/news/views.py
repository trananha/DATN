import datetime
from rest_framework.decorators import api_view
from django.db.models import Prefetch
from django.forms import ValidationError

from utils.api_decorator import json_response
from utils.validate_input import validate_user
from utils.messages import *

from .models import News
from .serializers import NewsSerializer


@api_view(['POST'])
@json_response
def create_news(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    title = data.get('title', None)
    author = data.get('author', None)
    content = data.get('content', None)
    date = data.get('date', datetime.datetime.now())

    if title is None:
        raise ValidationError(NEWS_TITLE_IS_EMPTY)
    if author is None:
        raise ValidationError(NEWS_AUTHOR_IS_EMPTY)
    if content is None:
        raise ValidationError(NEWS_CONTENT_IS_EMPTY)

    if date != datetime.datetime.now():
        print(date)
        day, month, year = date.split('-')
        date = datetime.date(
            year=int(year),
            month=int(month),
            day=int(day),
        )

    news = News.objects.create(
        title=title,
        content=content,
        author=author,
        date=date,
    )

    return NewsSerializer(
        instance=news,
        many=False,
    ).data


@api_view(['GET'])
@json_response
def get_list_news(request):
    news = News.objects.all()

    return NewsSerializer(
        instance=news,
        many=True,
    ).data
