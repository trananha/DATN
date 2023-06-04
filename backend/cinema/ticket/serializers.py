from rest_framework import serializers

from seat.serializers import SeatSerializer
from showtime.serializers import ShowtimeSerializer
from user_account.serializers import UserSerializer
from .models import Ticket, TicketSeat


class TicketSeatSerializer(serializers.ModelSerializer):
    seat = SeatSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = TicketSeat

        fields = (
            'seat',
        )

        read_only_fields = fields


class TicketSerializer(serializers.ModelSerializer):
    # created_at = serializers.DateTimeField(format="%d/%m/%Y %H:%M:%S")
    created_at = serializers.DateTimeField(format="%d/%m/%Y")

    user = UserSerializer(
        many=False,
        read_only=True,
    )

    showtime = ShowtimeSerializer(
        many=False,
        read_only=True,
    )

    seats = TicketSeatSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = Ticket

        fields = (
            'uid',
            'user',
            'showtime',
            'paid',
            'created_at',
            'seats',
            'total',
        )

        read_only_fields = fields
