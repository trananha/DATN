from django.db import models


class Category(models.Model):
    name = models.CharField(
        max_length=50,
        blank=False,
        null=False,
    )

    def __str__(self) -> str:
        return f'{self.name}'
