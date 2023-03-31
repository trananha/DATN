from rest_framework import serializers

from seat.serializers import SeatSerializer
from showtime.serializers import ShowtimeSerializer
from user_account.serializers import UserSerializer
from .models import (Ticket,)


class TicketSerializer(serializers.ModelSerializer):
    # created_at = serializers.DateTimeField(format="%d/%m/%Y %H:%M:%S")
    created_at = serializers.DateTimeField(format="%d/%m/%Y")

    user = UserSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = Ticket

        fields = (
            'uid',
            'user',
            'movie_name',
            'paid',
            'created_at',
        )

        read_only_fields = fields
