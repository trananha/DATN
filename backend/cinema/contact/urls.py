from django.urls import path

from contact import views


urlpatterns = [
    path('send/', views.create_contact),
    path('get/', views.get_contacts),
    path('reply/', views.reply_contact),
    path('delete/', views.delete_contact),
]
