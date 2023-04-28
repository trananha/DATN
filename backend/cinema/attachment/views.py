from datetime import datetime

from django.core.files.storage import FileSystemStorage
from rest_framework.decorators import api_view
from utils.api_decorator import json_response
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi

from .models import Attachment
from .serializers import AttachmentSerializer


test_param = openapi.Parameter('test', openapi.IN_QUERY, description="test manual param", type=openapi.TYPE_BOOLEAN)
user_response = openapi.Response('response description', AttachmentSerializer)


@api_view(['POST'])
@json_response
def create_attachment(request):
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

    data = AttachmentSerializer(
        instance=new_attachment,
        many=False,
    ).data

    return data
        
@api_view
@json_response
def get_attachment(request):
    user = request.user
