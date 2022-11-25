import os

DEFAULT_ITEMS_PER_PAGE = 5
DOMAIN = 'http://localhost:3000'

# Excel data column formats
DATA_STANDARD_COLUMN = [
    'ID', 'Field', 'Data Format', 'Input Format', 'Code', 'Value',
    'Units', 'Required', 'Hidden', 'Group',
]

UNUSE_SHEETS = ['Groups', 'Utils']
GROUP_COLUMN = [
    'Group Name', 'Repeat Number', 'Repeat Max',
]

# Pagination
DEFAULT_PAGE_SIZE = int(str(os.environ.get('DEFAULT_PAGE_SIZE')))
PAGE_SIZE_MAX = int(str(os.environ.get('PAGE_SIZE_MAX')))

# Dimension formats
DIMENSION_THUMBNAIL = 750

IMAGE_EXTENTIONS = [
    'apng', 'avif', 'gif', 'jpg', 'jpeg', 'jfif', 'pjpeg', 'pjp', 'png', 'webp'
]


PASSWORD_LENGTH = int(str(os.environ.get("PASSWORD_LENGTH")))
MAX_CODE_LENGTH = int(str(os.environ.get("MAX_CODE_LENGTH")))

PERMISSIONS = [
    'Can add user',
    'Can change user',
    'Can delete user',
    'Can view user',

    'Can add subject',
    'Can view subject',
    'Can change subject',
    'Can delete subject',

    'Can add visit',
    'Can view visit',
    'Can change visit',
    'Can delete visit',

    'Can add prescription',
    'Can change prescription',
    'Can delete prescription',
    'Can view prescription',

    'Can add user role',
    'Can change user role',
    'Can delete user role',
    'Can view user role',

    'Can add subject audit log',
    'Can change subject audit log',
    'Can delete subject audit log',
    'Can view subject audit log',

    'Can add observation',
    'Can change observation',
    'Can delete observation',
    'Can view observation',

    'Can add encounter',
    'Can change encounter',
    'Can delete encounter',
    'Can view encounter',

    'Can view encounter',
    'Can create encounter of locked visit',
]
