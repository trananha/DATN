from rest_framework import serializers

from .models import News


class NewsSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(
        format="%d/%m/%Y %H:%M",
    )

    date = serializers.DateField(
        format="%d/%m/%Y",
    )

    class Meta:
        model = News

        fields = (
            'id',
            'title',
            'author',
            'content',
            'date',
            'created_at',
        )

        read_only_fields = fields