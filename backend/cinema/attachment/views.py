from datetime import datetime

from django.core.files.storage import FileSystemStorage
from rest_framework.decorators import api_view
from utils.api_decorator import json_response
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
import pyrebase

from .models import Attachment
from .serializers import AttachmentSerializer


test_param = openapi.Parameter('test', openapi.IN_QUERY, description="test manual param", type=openapi.TYPE_BOOLEAN)
user_response = openapi.Response('response description', AttachmentSerializer)

config = {
    "apiKey": "AIzaSyBJHoUNH07XEbgyudsuoUtC8KVR8h5DgOc",
    "authDomain": "bku-cinema-df6cb.firebaseapp.com",
    "projectId": "bku-cinema-df6cb",
    "storageBucket": "bku-cinema-df6cb.appspot.com",
    "messagingSenderId": "909307868144",
    "appId": "1:909307868144:web:126ac110516a7d03c6a335",
    "measurementId": "G-QMLGRBP9L6",
    "databaseURL": "https://bku-cinema-df6cb-default-rtdb.asia-southeast1.firebasedatabase.app"
}

firebase = pyrebase.initialize_app(config)
storage = firebase.storage()


@api_view(['POST'])
@json_response
def create_attachment(request):
    data = request.POST.copy()

    user = request.user
    file = request.FILES.pop('file')[0]

    file_storage = FileSystemStorage(location='../../frontend/public/image/')
    fname = file_storage.save(file.name, file)
    file_name = f"{file.name}{datetime.now()}"
    storage.child("image/" + file_name).put(file)
    delete = file_storage.delete(file.name)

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
