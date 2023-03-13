from rest_framework import serializers

from .models import Contact


class ContactSerializer(serializers.ModelSerializer):
    time = serializers.DateTimeField(
        format="%d/%m/%Y %H:%M:%S",
    )

    class Meta:
        model = Contact

        fields = '__all__'

        read_only_fields = fields
