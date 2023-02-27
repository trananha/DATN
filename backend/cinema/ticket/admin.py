from django.contrib import admin

from .models import (Ticket, TicketSeat)

admin.site.register(Ticket)
admin.site.register(TicketSeat)
