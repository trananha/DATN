from rest_framework import serializers

from attachment.serializers import AttachmentSerializer

from .models import News


class NewsSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(
        format="%d/%m/%Y %H:%M",
    )

    date = serializers.DateField(
        format="%d/%m/%Y",
    )

    attachment = AttachmentSerializer(
        many=False,
        read_only=True,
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
            'attachment',
        )

        read_only_fields = fields