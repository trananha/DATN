# from django.db.models.signals import post_save
# from django.dispatch import receiver

# from .models import Chair


# @receiver(post_save, sender=Chair)
# def save_chair_name(sender, instance, **kwargs):
#     chairs = sender.objects.all()

#     for chair in chairs:
#         column_text = chr(chair.column_no+96).upper()

#         chair.name = '{}{}'.format(
#             chair.row_no,
#             column_text,
#         )

#         chair.save()
