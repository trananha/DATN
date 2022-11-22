# Default message code for exceptions
SUCCESS = 'SUCCESS'
CONTACT_ADMIN_FOR_SUPPORT = 'CONTACT_ADMIN_FOR_SUPPORT'

ERROR_MESSAGES = {
    SUCCESS: 'Success',
    CONTACT_ADMIN_FOR_SUPPORT: 'Contact admin for support',

    # Default message code for exceptions
    'VALIDATION_ERROR': 'Validation error',
    'PARSE_ERROR': 'Parse error',
    'AUTHENTICATION_FAILED': 'Authentication failed',
    'NOT_AUTHENTICATED': 'Not authenticated',
    'NOT_FOUND': 'Not found',
    'SORT_TYPE_NOT_SUPPORT': 'This sort type is not supported',

    # Permission errors
    'PERMISSION_DENIED': 'Permission denied',
    'USER_DOES_NOT_HAVE_PERMISSIONS': 'User does not have these permissions',

    # Raise when a required field is missing
    'MISSING_FIELD': 'Missing field',

    # Raise when a field is invalid (e.g. wrong type)
    'INVALID_FIELD': 'Invalid field',

    # Validation errors
    'INVALID_ARGUMENTS': 'Invalid arguments',

    # [APPLICATION] - User errors
    'ADMIN_NOT_FOUND': 'The system need an admin user to be created',
    'CURRENT_PASSWORD_NOT_MATCH': 'Current password not match',
    'USER_NOT_FOUND_BY_EMAIL': 'User with email {email} does not exist',
    'USER_WITH_USERNAME_NOT_EXISTED': 'User with username {username} does not exist',
    'USER_WITH_EMAIL_EXISTED': 'User with email {email} already exists',
    'ACCOUNT_LOCKED_OR_DISABLE': 'Your account is locked or disabled. Please contact your administrator',

    # [APPLICATION] - Site errors
    'SITE_NOT_FOUND': 'Site with this uid is not found',
    'SITE_CONFIGURATION_NOT_FOUND': 'Site configuration is not found',
    'VALUE_TYPE_NOT_FOUND': 'Value type not found',

    # [APPLICATION] - Role errors
    'USER_ALREADY_HAS_THIS_ROLE': 'User already has this role',
    'ROLE_NOT_FOUND': 'This role does not support yet',
    'USER_NOT_BELONG_THIS_SITE': 'User does not belong to this site',


    # [APPLICATION] - Oauthenticate errors
    'NEED_LOGIN': 'You need login to perform this action',
    'INVALID_OR_EXPIRED_TOKEN': 'Token is invalid or expired',
    'MISSING_ACCESS_TOKEN': 'Authenticate token must not be empty',
    'INVALID_ACCOUNT': 'Your account is invalid or not exists',
    'ACCOUNT_ACTIVATED': 'Your account has been activated',
    'NOT_FOUND_USER_DEVICE_TOKEN': 'User device token not found',
    'USER_ACTIVATION_NOT_FOUND': 'Your activation code is invalid or expired',
    'NEED_ACTIVATED': 'Please confirm the activation email before loging in.',
    'INVALID_USERNAME_OR_PASSWORD': "Your username or password is invalid",

    # [APPLICATION] - Subject errors
    'SUBJECT_NOT_FOUND_BY_UID': 'This subject does not exist',
    'SUBJECT_HAS_DUPLICATE_SITE_AND_CODE': 'This site already has subject with this code',
    'RELATIVE_SUBJECT_NOT_FOUND_BY_UID': 'This subject does not have this relative',
    'SUBJECT_LOCKED': 'Subject is locked',
    'SUBJECT_NOT_LOCKED': 'Subject is not locked',
    'SUBJECT_REMOVED': 'Subject is removed',
    'SUBJECT_NOT_REMOVED': 'Subject is not removed',

    # [APPLICATION] - Visit errors
    'VISIT_NOT_FOUND': 'Visit not found',
    'VISIT_NOT_AVAILABLE': 'Visit is not available',


    # [APPLICATION] - Encounter errors
    'ENCOUNTER_NOT_FOUND_BY_UID': 'Encounter not found by uid',
    'ENCOUNTER_NOT_MATCH_VISIT': 'Encounter is not match with visit',


    # [APPLICATION] - Attachment errors
    'ATTACHMENT_NOT_FOUND': 'Attachment not found',
    'ATTACHMENT_NOT_BELONG_TO_SUBJECT': 'Attachment not belong to subject',

    # [APPLICATION] - Form errors
    'FORM_NOT_FOUND': 'Form not found',
    'FORM_ALREADY_EXIST': 'Form already exist',
    'FORM_GROUP_NOT_FOUND': 'Form group not found',
    'DUPLICATE_FORM_GROUP': 'Duplicate form group name',
    'FORM_ITEM_NOT_FOUND': 'Form item not found',
    'DUPLICATE_FORM_ITEM': 'Duplicate form item name',
    'ITEM_OPTION_NOT_FOUND': 'Item option not found',
    'FORM_ITEM_ELEMENT_TYPE_NOT_FOUND': 'Form item element type not found',
    'DEFAULT_VALUE_INVALID': 'Item {item_name} has invalid default value',
    'INVALID_OPTION_ITEM': 'Item {item_name} has invalid option value in {option_name}',
    'GROUP_NOT_IN_FORM_GROUPS': 'Group is not in form_groups',
    'DUPLICATE_OPTION_ITEM': 'Duplicate option item name',

    # [APPLICATION] - Observation errors
    'ITEM_VALUE_REQUIRED': 'Item value is required',
    'ITEM_VALUE_INVALID': 'Item value is invalid',
    'OBSERVATION_NOT_FOUND': 'Observation does not exist',
    'NOT_SUPPORTED_ITEMS': 'Not supported items: {items}',
    'ITEM_ORDINAL_DUPLICATED': 'Item {item_name} has duplicate ordinal',
    'DUPLICATE_VALUE_FOR_ITEM': 'Duplicate value for item name: {name}',
    'DUPLICATE_VALUE_FOR_ITEM_WITH_ORDINAL': 'Duplicate value for item name: {name} with ordinal: {ordinal}',
    'MISSING_ORDINAL_FOR_ITEM': 'Missing ordinal for item name: {name}',

    # [APPLICATION] - Prescription errors
    'PRESCRIPTION_NOT_FOUND_BY_UID': 'Prescription not found by uid',
    'PRESCRIPTION_REASON_NOT_FOUND_BY_UID': 'Prescription reason not found by uid',
    'PRESCRIPTION_ELEMENT_NOT_FOUND_BY_UID': 'Prescription element not found by uid',


    # [Utils] - File handling errors
    'INVALID_SHEET': 'Sheets that create FORM is invalid headers',
    'INVALID_FORM_COLUMNS': 'Sheet that create FORM must have columns in {columns}',

    # [Utils] - Utils functions errors
    'CAN_NOT_GET_MODEL': 'Can not get model',

    # [Common] - Common errors
    'EXPIRED_SESSION': 'Session has expired',
    'PAGE_NOT_FOUND': 'Page not found',
    'METHOD_NOT_ALLOWED': 'Method not allowed',



    'SORT_TYPE_NOT_SUPPORT': 'This sort type is not supported',
    'SERVER_ERROR': 'The server error occurred',
    'VALIDATION_ERROR': 'Invalid input',
    'PARSE_ERROR': 'Malformed request',
}
