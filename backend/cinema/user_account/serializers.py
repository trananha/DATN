from attachment.models import Attachment
from attachment.serializers import AttachmentSerializer
from rest_framework import serializers

from .models import User


class UserSerializer(serializers.ModelSerializer):
    avatar = AttachmentSerializer(read_only=True, many=False)
    class Meta:
        model = User
        fields = (
            'username',
            'email',
            'phone',
            'full_name',
            'nick_name', 
            'avatar',
            'gender',
            'birthday',
            'address',
            'is_superuser',
            'is_admin',
        )
        read_only_fields = fields
