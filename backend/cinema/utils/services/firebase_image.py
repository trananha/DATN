import pyrebase
from datetime import datetime
from drf_yasg import openapi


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


def upload_image(file_name, file, poster):
    child_link = ('image/'+file_name) if poster else ('avatar/'+file_name)

    storage.child(child_link).put(file)

    return storage.child(child_link).get_url(firebase_user['idToken'])
