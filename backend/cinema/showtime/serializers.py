from rest_framework import serializers

from movie.serializers import MovieSerializer
from .models import Showtime


class ShowtimeSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(
        read_only=True,
    )

    class Meta:
        model = Showtime

        fields = (
            'uid',
            'movie',
            'date',
            'is_sold_out',
        )

        read_only_field = (
            'uid',
            'movie',
            'date',
            'is_sold_out',
        )
