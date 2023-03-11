from rest_framework import serializers

from .models import Branch


class BranchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Branch

        fields = (
            'name',
            'address',
            'phone_number',
            'date_start',
        )

        read_only_field = fields
