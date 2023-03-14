from rest_framework import serializers

from branch.serializers import BranchSerializer

from .models import Room


class RoomSerializer(serializers.ModelSerializer):
    branch = BranchSerializer(
        many=False,
        read_only=True,
    )

    class Meta:
        model = Room
        fields = (
            'id',
            'name',
            'branch',
            'num_column',
            'num_row',
        )
