from rest_framework import serializers

from .models import Movie


class MovieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Movie

        fields = (
            'uid', 'name', 'country',
            'publish_date', 'studio',
            'duration', 'description',
            'director', 'rating',
        )

        read_only_field = (
            'uid', 'name', 'country',
            'studio', 'director',
            'duration', 'description',
        )
