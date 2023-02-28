from rest_framework import serializers

from seat.serializers import SeatSerializer
from showtime.serializers import ShowtimeSerializer
from user_account.serializers import UserSerializer
from movie.serializers import MovieSerializer
from .models import (Ticket,)


class TicketSerializer(serializers.ModelSerializer):
    user = UserSerializer(
        many=False,
        read_only=True,
    )

    seat = SeatSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = Ticket

        fields = (
            'user',
            'seat',
        )

        read_only_field = fields
