from rest_framework import serializers

from room.serializers import RoomSerializer
from movie.serializers import MovieSerializer

from .models import Showtime


class ShowtimeSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(
        read_only=True,
        many=False,
    )

    room = RoomSerializer(
        read_only=True,
        many=False,
    )

    date = serializers.DateField(
        format='%d/%m/%Y',
    )

    show_time = serializers.TimeField(
        format='%H:%M',
    )

    class Meta:
        model = Showtime

        fields = (
            'uid',
            'movie',
            'date',
            'show_time',
            'room',
            'is_sold_out',
            'deleted',
            'num_seats_sold',
        )

        read_only_fields = fields
