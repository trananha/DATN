from rest_framework import serializers

from .models import News


class NewsSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(
        format="%d/%m/%Y %H:%M",
    )

    class Meta:
        model = News

        fields = (
            'id',
            'title',
            'author',
            'content',
            'created_at',
        )

        read_only_fields = fields