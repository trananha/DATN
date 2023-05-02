from django.urls import path

from ticket import views


urlpatterns = [
    path('create/', views.create_ticket),
    path('list/', views.get_tickets),
    path('detail/', views.get_ticket_detail),
    path('accept/', views.accept_ticket_payment),
    path('not_accept/', views.get_tickets_not_accepted),
    path('cancel/', views.cancel_unpaid_ticket),

    # views for connect to Zalopay
    path('create_order_zalopay/', views.create_order_zalopay),
    path('payment_method_zalopay/', views.get_payment_method_zalopay),
]
