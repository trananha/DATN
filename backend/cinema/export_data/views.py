import xlwt
from django.http import HttpResponse
from django.forms import ValidationError
from rest_framework.decorators import api_view
from django.db.models import Prefetch

from category.models import Category
from user_account.models import User
from movie.models import Movie
from branch.models import Branch


@api_view(['GET'])
def export_csv_file(request):
    response = HttpResponse(content_type='application/ms-excel')
    response['Content-Disposition'] = 'attachment; filename="data.xls"'

    wb = xlwt.Workbook(encoding='utf-8')

    # Start sheet name User
    ws = wb.add_sheet('User')

    # Sheet header, first row
    row_num = 0

    font_style = xlwt.XFStyle()
    font_style.font.bold = True

    columns = [
        'Username', 'Password', 'Email', 'Phone', 'Full Name', 'Gender',
        'Birthday', 'Address', 'Status', 'Active', 'Ativate code',
        'Is superuser', 'Is admin',
    ]

    for col_num in range(len(columns)):
        ws.write(row_num, col_num, columns[col_num], font_style) # at 0 row 0 column 

    # Sheet body, remaining rows
    font_style = xlwt.XFStyle()

    rows = User.objects.all().values_list(
        'username', 'password', 'email', 'phone', 'full_name', 'gender',
        'birthday', 'address', 'status', 'active', 'activate_code',
        'is_superuser', 'is_admin',
    )

    for row in rows:
        row_num += 1

        for col_num in range(len(row)):
            ws.write(row_num, col_num, row[col_num], font_style)

    # Start sheet name Movie
    ws = wb.add_sheet('Movie')

    # Sheet header, first row
    row_num = 0

    font_style = xlwt.XFStyle()
    font_style.font.bold = True

    columns = [
        'Name', 'Country', 'Is published', 'Studio', 'Duration', 'Director',
        'Rating', 'Num rating', 'Num save', 'Description', 'Deleted',
    ]

    for col_num in range(len(columns)):
        ws.write(row_num, col_num, columns[col_num], font_style) # at 0 row 0 column 

    # Sheet body, remaining rows
    font_style = xlwt.XFStyle()

    rows = Movie.objects.all().values_list(
        'name', 'country', 'is_published', 'studio',
        'duration', 'director', 'rating', 'num_rating',
        'num_save', 'description', 'deleted',
    )

    for row in rows:
        row_num += 1

        for col_num in range(len(row)):
            ws.write(row_num, col_num, row[col_num], font_style)

    # Start sheet name Branch
    ws = wb.add_sheet('Branch')

    # Sheet header, first row
    row_num = 0

    font_style = xlwt.XFStyle()
    font_style.font.bold = True

    columns = [
        'Name', 'Address',
        'Phone', 'Num rooms',
        'Date start',
    ]

    for col_num in range(len(columns)):
        ws.write(row_num, col_num, columns[col_num], font_style) # at 0 row 0 column 

    # Sheet body, remaining rows
    font_style = xlwt.XFStyle()

    rows = Branch.objects.all().values_list(
        'name', 'address',
        'phone_number', 'num_rooms',
        'date_start',
    )

    for row in rows:
        row_num += 1

        for col_num in range(len(row)):
            ws.write(row_num, col_num, row[col_num], font_style)

    wb.save(response)

    return response
