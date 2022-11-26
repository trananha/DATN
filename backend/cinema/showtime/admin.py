from django.contrib import admin

from .models import Showtime, Ticket


admin.site.register(Showtime)
admin.site.register(Ticket)
