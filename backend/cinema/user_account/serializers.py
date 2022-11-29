from attachment.models import Attachment
from attachment.serializers import AttachmentSerializer
from rest_framework import serializers

from .models import User


class UserSerializer(serializers.ModelSerializer):
    avatar = AttachmentSerializer(read_only=True, many=True)
    class Meta:
        model = User
        fields = (
            'username',
            'email',
            'phone_number',
            'full_name',
            'nick_name', 
            'avatar',
        )
        read_only_fields = fields
