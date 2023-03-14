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

    class Meta:
        model = Showtime

        fields = (
            'uid',
            'movie',
            'date',
            'time',
            'show_time',
            'room',
            'is_sold_out',
        )

        read_only_fields = fields
