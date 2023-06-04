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
    "apiKey": "AIzaSyD8mdCffdXxp5OQSUHgW2Algw-VUEcydd4",
    "authDomain": "bkucinema-f5cc2.firebaseapp.com",
    "projectId": "bkucinema-f5cc2",
    "storageBucket": "bkucinema-f5cc2.appspot.com",
    "messagingSenderId": "565569544019",
    "appId": "1:565569544019:web:251899dae6ea9d09968ba6",
    "measurementId": "G-718Z8612TJ",
    "databaseURL": "https://console.firebase.google.com/project/bkucinema-f5cc2/storage/bkucinema-f5cc2.appspot.com/files"
}

firebase = pyrebase.initialize_app(config)
storage = firebase.storage()

auth = firebase.auth()
email = 'bkucinema@gmail.com'
password = 'bkucinema123456'
firebase_user = auth.sign_in_with_email_and_password(email, password)


@api_view(['POST'])
@json_response
def create_attachment(request):
    data = request.POST.copy()

    user = request.user
    file = request.FILES.pop('file')[0]

    file_name = '{}.{}.{}'.format(file.name, datetime.now().date(), datetime.now().time())
    storage.child("image/" + file_name).put(file)

    url = storage.child('image/'+file_name).get_url(firebase_user['idToken'])

    new_attachment = Attachment.objects.create(
        file_name=file_name,
        display_name=file.name,
        file_path=url,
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
