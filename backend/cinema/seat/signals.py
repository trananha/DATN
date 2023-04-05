from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Seat


@receiver(
    post_save,
    sender=Seat,
)
def update_showtime_condition(sender, instance, **kwargs):
    try:
        seat = Seat.objects.filter(
            showtime=instance.showtime,
            user=None,
        )

    except Seat.DoesNotExist:
        instance.showtime.is_sold_out = True
