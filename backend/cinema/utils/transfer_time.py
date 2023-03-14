from datetime import time
from django.forms import ValidationError
from utils.messages import *

showtimes = [
    ('1', time(hour=9, minute=30, second=0)),
    ('2', time(hour=12, minute=0, second=0)),
    ('3', time(hour=14, minute=30, second=0)),
    ('4', time(hour=17, minute=0, second=0)),
    ('5', time(hour=19, minute=30, second=0)),
    ('6', time(hour=22, minute=0, second=0)),
]

def transfer_time(time_code):
    for showtime in showtimes:
        if showtime[0] == time_code:
            return showtime[1]
        else:
            continue

    if showtime[0] != time_code:
        raise ValidationError(TIME_CODE_NOT_EXIST)
