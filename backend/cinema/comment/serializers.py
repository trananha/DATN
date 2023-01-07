from rest_framework import serializers

from movie.serializers import MovieSerializer
from user_account.serializers import UserSerializer

from .models import MovieComment


class MovieCommentSerializer(serializers.ModelSerializer):
    user = UserSerializer(
        read_only=True,
        many=False,
    )

    created_at = serializers.DateTimeField(
        format="%d-%m-%Y %H:%M:%S",
    )

    class Meta:
        model = MovieComment

        fields = (
            'id',
            'movie',
            'user',
            'content',
            'num_like',
            'num_dislike',
            'created_at',
        )

        read_only_field = fields
