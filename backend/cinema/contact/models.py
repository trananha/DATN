from django.db import models
from user_account.models import User


class Contact(models.Model):
    name = models.CharField(
        max_length=255,
        null=False,
        blank=False,
    )

    email = models.CharField(
        max_length=255,
        null=False,
        blank=False,
    )

    topic = models.CharField(
        max_length=255,
        null=False,
        blank=False,
    )

    content = models.TextField(
        max_length=10240,
        null=False,
        blank=False,
    )

    time = models.DateTimeField(
        auto_now_add=True,
        null=False,
        blank=False,
    )

    reply = models.TextField(
        max_length=10000,
        null=True,
        blank=True,
    )

    is_replied = models.BooleanField(
        default=False,
        null=False,
        blank=False,
    )

    admin = models.ForeignKey(
        to=User,
        on_delete=models.CASCADE,
        to_field='id',
        related_name='contact_fk_admin',
        db_column='admin_id',
        db_constraint=False,
        null=True,
        blank=True,
    )
