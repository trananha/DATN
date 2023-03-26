from django.urls import path

from ticket import views


urlpatterns = [
    path('create/', views.create_ticket),
    path('create_order_zalopay/', views.create_order_zalopay),
    path('payment_method_zalopay/', views.get_payment_method_zalopay),
    path('cancel/', views.cancel_tickets),
]
