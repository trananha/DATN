from django.db import models

from attachment.models import Attachment


class News(models.Model):
    attachment = models.ForeignKey(
        to=Attachment,
        on_delete=models.SET_NULL,
        to_field='uid',
        related_name='news_fk_attachment',
        db_column='attachment_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now=False,
        auto_now_add=True,
        null=False,
        blank=False,
    )

    title = models.TextField(
        max_length=2048,
        null=False,
        blank=False,
    )

    content = models.TextField(
        max_length=100000,
        null=False,
        blank=False,
    )

    author = models.CharField(
        max_length=255,
        null=False,
        blank=False,
    )

    date = models.DateField(
        auto_now=False,
        auto_now_add=False,
        editable=True,
        null=True,
        blank=True,
    )
