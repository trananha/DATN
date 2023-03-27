from rest_framework import serializers

from room.serializers import RoomSerializer
from showtime.serializers import ShowtimeSerializer

from .models import (
    Seat, Chair,
)


class ChairSerializer(serializers.ModelSerializer):
    room = RoomSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = Chair

        fields = (
            'id',
            'room',
            'name',
            'row_no',
            'column_no',
            'chair_type',
            'status',
        )

        read_only_fields = fields

class SeatSerializer(serializers.ModelSerializer):
    chair = ChairSerializer(
        many=False,
        read_only=True,
    )

    # showtime = ShowtimeSerializer(
    #     many=False,
    #     read_only=True,
    # )

    class Meta:
        model = Seat

        fields = (
            'uid',
            'is_booked',
            'chair',
            'user',
            # 'showtime',
        )

        read_only_fields = fields
