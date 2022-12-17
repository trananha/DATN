from rest_framework import serializers

from user_account.serializers import UserSerializer

from .models import Movie, MovieRating, MovieSave


class MovieSerializer(serializers.ModelSerializer):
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

class MovieSaveSerializer(serializers.ModelSerializer):
    movie = MovieSerializer

    class Meta:
        model = MovieSave

        fields = (
            'movie',
            'user',
        )

        read_only_field = (
            'movie',
            'user',
        )
