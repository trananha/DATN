from rest_framework import serializers

from user_account.serializers import UserSerializer

from .models import Movie, MovieRating, MovieSpecialAttribute


class MovieSerializer(serializers.ModelSerializer):
    publish_date = serializers.DateField(
        format="%d/%m/%Y",
    )

    class Meta:
        model = Movie

        fields = (
            'id', 'name', 'country',
            'publish_date', 'studio',
            'duration', 'description',
            'director', 'rating',
            'num_rating',
        )

        read_only_field = (
            'id', 'name', 'country',
            'studio', 'director',
            'duration', 'description',
        )

class MovieRatingSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovieRating

        fields = (
            'movie',
            'point',
            'created_at',
        )

        read_only_field = (
            'movie',
            'point',
            'created_at',
        )

class MovieSpecialAttributeSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(many=False, read_only=True)

    class Meta:
        model = MovieSpecialAttribute

        fields = (
            'movie',
            'user',
            'saved',
            'hidden',
        )

        read_only_field = (
            'movie',
            'user',
            'saved',
            'hidden',
        )
