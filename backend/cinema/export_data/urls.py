from django.urls import path

from export_data import views


urlpatterns = [
    path('csv/', views.export_csv_file),
]
