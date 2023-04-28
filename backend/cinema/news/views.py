import datetime
from rest_framework.decorators import api_view
from django.db.models import Prefetch
from django.forms import ValidationError
from django.core.files.storage import FileSystemStorage

from utils.api_decorator import json_response
from utils.validate_input import validate_user
from utils.messages import *
from attachment.models import Attachment
from utils.enums import Attachment_type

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

    data = request.POST.copy()

    """Create attachment for news image"""
    file = request.FILES.pop('file')[0]

    file_storage = FileSystemStorage(location='../../frontend/public/image/')
    fname = file_storage.save(file.name, file)
    file_name = f"{file.name}{datetime.datetime.now()}"
    
    title = data.pop('title', None)[0]
    author = data.pop('author', None)[0]
    content = data.pop('content', None)[0]
    date = data.pop('date', datetime.datetime.now())[0]

    if title is None:
        raise ValidationError(NEWS_TITLE_IS_EMPTY)
    if author is None:
        raise ValidationError(NEWS_AUTHOR_IS_EMPTY)
    if content is None:
        raise ValidationError(NEWS_CONTENT_IS_EMPTY)

    new_attachment = Attachment.objects.create(
        file_name=file_name,
        display_name=file.name,
        file_path='{}{}'.format('/image', file_storage.url(fname)),
        **data,
        user=user,
        type=Attachment_type.NEWS,
    )

    

    if date != datetime.datetime.now():
        print(date)
        day, month, year = date.split('-')
        date = datetime.date(
            year=int(year),
            month=int(month),
            day=int(day),
        )

    news = News.objects.create(
        attachment = new_attachment,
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


@api_view(['POST'])
@json_response
def edit_news(request):
    user = request.user

    validate_user(
        user=user,
        admin_required=True,
    )

    data = request.data.copy()

    news_id = data.get('id', None)
    if news_id is None:
        raise ValidationError(ID_REQUIRED)

    news = News.objects.get(id=news_id)

    title = data.get('title', news.title)
    author = data.get('author', news.author)
    content = data.get('content', news.content)
    date = data.get('date', None)

    if date is None:
        date = news.date
    else:
        day, month, year = date.split('-')
        date = datetime.date(
            year=int(year),
            month=int(month),
            day=int(day),
        )

    news.title = title
    news.content = content
    news.author = author
    news.date = date
    news.save()

    return NewsSerializer(
        instance=news,
        many=False,
    ).data
