from rest_framework import serializers

from .models import Branch


class BranchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Branch

        fields = (
            'id',
            'name',
            'address',
            'phone_number',
            'num_rooms',
            'date_start',
        )

        read_only_fields = fields
