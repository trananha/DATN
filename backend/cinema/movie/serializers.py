from rest_framework import serializers

from user_account.serializers import UserSerializer
from category.serializers import CategorySerializer
from attachment.serializers import AttachmentSerializer

from .models import Movie, MovieUser, MovieCategory


class MovieCategorySerializer(serializers.ModelSerializer):
    tag = CategorySerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = MovieCategory

        fields = (
            'tag',
        )

        read_only_fields = fields


class MovieSerializer(serializers.ModelSerializer):
    tags = MovieCategorySerializer(
        many=True,
        read_only=True,
    )

    attachment = AttachmentSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = Movie

        fields = (
            'id',
            'attachment',
            'name',
            'country',
            'is_published',
            'studio',
            'duration',
            'description',
            'director',
            'rating',
            'num_rating',
            'num_save',
            'tags',
            'deleted',
        )

        read_only_fields = fields


class MovieUserSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(
        read_only=True,
        many=False,
    )

    class Meta:
        model = MovieUser

        fields = (
            'id',
            'movie',
            'user',
            'saved',
            'hidden',
            'point',
            'recommend',
        )

        read_only_fields = fields
