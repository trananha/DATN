
def format_date(date):
    data = date.split('-')

    return "{}/{}/{}".format(data[2], data[1], data[0])
