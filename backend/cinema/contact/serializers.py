from rest_framework import serializers

from .models import Contact


class ContactSerializer(serializers.ModelSerializer):
    time = serializers.DateTimeField(
        format="%d/%m/%Y %H:%M:%S",
    )

    class Meta:
        model = Contact

        fields = (
            'id',
            'name',
            'email',
            'topic',
            'content',
            'time',
            'is_replied',
        )

        read_only_fields = fields
