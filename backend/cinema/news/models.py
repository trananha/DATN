from django.db import models


class News(models.Model):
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
