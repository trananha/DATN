from enum import unique

from django.db import models


@unique
class Gender(models.TextChoices):
    MALE = 'Nam'
    FEMALE = 'Nữ'
    OTHER = 'Khác'

@unique
class Status(models.TextChoices):
    AVAILABLE='AVAILABLE'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'

@unique
class Attachment_type(models.TextChoices):
    AVATAR = 'AVATAR'
    POSTER = 'MOVIE_POSTER'
    NEWS = 'NEWS_IMAGE'

@unique
class AttachmentStorageType(models.TextChoices):
    S3 = 'S3'
    INTERNAL = 'INTERNAL'


@unique
class EntityType(models.TextChoices):
    AVATAR = 'AVATAR'
    SITE_LOGO = 'SITE LOGO'
    VISIT_ATTACHMENT = 'VISIT_ATTACHMENT'
    PRESCRIPTION_ATTACHMENT = 'PRESCRIPTION_ATTACHMENT'
    ENCOUNTER_ATTACHMENT = 'ENCOUNTER_ATTACHMENT'
    POSTER = 'POSTER'


@unique
class DimensionType(models.TextChoices):
    X_LARGE = 'X_LARGE'
    LARGE = 'LARGE'
    MEDIUM = 'MEDIUM'
    SMALL = 'SMALL'
    X_SMALL = 'X_SMALL'
    THUMBNAIL = 'THUMBNAIL'


@unique
class ActionType(models.TextChoices):
    CREATE_NEW_ACCOUNT = 'CREATE_NEW_ACCOUNT'
    CHANGE_PASSWORD = 'CHANGE_PASSWORD'
    RESET_PASSWORD = 'RESET_PASSWORD'
    CREATE_GROUP_ACCOUNT = 'CREATE_GROUP_ACCOUNT'
    OTP_VERIFY = 'OTP_VERIFY'


@unique
class UserStatus(models.TextChoices):
    LOCKED = 'LOCKED',
    AVAILABLE = 'AVAILABLE'


@unique
class DeviceType(models.TextChoices):
    ANDROID = 'ANDROID'
    IOS = 'IOS'
    WEBAPP = 'WEBAPP'


@unique
class MrsStatus(models.TextChoices):
    AVAILABLE = 'AVAILABLE'
    CLOSED = 'CLOSED'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'

@unique
class SubjectStatus(models.TextChoices):
    AVAILABLE = 'AVAILABLE'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'

@unique
class VisitMrsStatus(models.TextChoices):
    SCHEDULED = 'SCHEDULED'
    AVAILABLE = 'AVAILABLE'
    COMPLETED = 'COMPLETED'
    CLOSED = 'CLOSED'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'

@unique
class EncounterStatus(models.TextChoices):
    AVAILABLE = 'AVAILABLE'
    CLOSED = 'CLOSED'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'

@unique
class ObservationStatus(models.TextChoices):
    AVAILABLE = 'AVAILABLE'
    PARTIALDATA = 'PARTIALDATA'
    COMPLETED = 'COMPLETED'
    CLOSED = 'CLOSED'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'


@unique
class VisitStatus(models.TextChoices):
    AVAILABLE = 'AVAILABLE'
    LOCKED = 'LOCKED'
    REMOVED = 'REMOVED'
    OUT_OF_DATE = 'OUT_OF_DATE'
    NOT_STARTED = 'NOT_STARTED'
    COMPLETE = 'COMPLETE'


@unique
class PaymentType(models.TextChoices):
    HEALTHINSURANCE = 'HEALTHINSURANCE'
    PAID = 'PAID'
    FREE = 'FREE'
    OTHER = 'OTHER'


@unique
class VisitedType(models.TextChoices):
    IN = 'IN'
    OUT = 'OUT'
    OTHER = 'OTHER'


@unique
class DuongUongType(models.TextChoices):
    UONG = 'UONG'
    TIEM = 'TIEM'
    KHAC = 'KHAC'


@unique
class ItemElementType(models.TextChoices):
    BOOLEAN = 'BOOLEAN'
    INTEGER = 'INTEGER'
    FLOAT = 'FLOAT'
    STRING = 'STRING'


class ItemType(models.TextChoices):
    HEADER = 'HEADER'
    BOOLEAN = 'BOOLEAN'
    INTEGER = 'INTEGER'
    FLOAT = 'FLOAT'
    STRING = 'STRING'
    DATE = 'DATE'
    DATETIME = 'DATETIME'
    SET = 'SET'
    LIST = 'LIST'
    FILE = 'FILE'
    FILES = 'FILES'


@unique
class StoreType(models.TextChoices):
    INTERNAL = 'INTERNAL'
    S3 = 'S3'


@unique
class ValueType(models.TextChoices):
    BOOLEAN = 'BOOLEAN'
    INTEGER = 'INTEGER'
    FLOAT = 'FLOAT'
    STRING = 'STRING'
    DATE = 'DATE'
    DATETIME = 'DATETIME'


@unique
class RoleUser(models.TextChoices):
    OWNER = 'OWNER'
    COORDINATOR = 'COORDINATOR'
    INVESTIGATOR = 'INVESTIGATOR'


@unique
class AuditActionType(models.TextChoices):
    CREATED = 'CREATED'
    CHANGED = 'CHANGED'
    DELETED = 'DELETED'


@unique
class AuditType(models.TextChoices):
    SUBJECT = 'SUBJECT'
    SUBJECT_RELATIVE = 'SUBJECT_RELATIVE'
    VISIT = 'VISIT'
    OBSERVATION = 'OBSERVATION'
    ITEM_DATA = 'ITEM_DATA'
    PRESCRIPTION = 'PRESCRIPTION'
    PRESCRIPTION_ELEMENT = 'PRESCRIPTION_ELEMENT'
    PRESCRIPTION_REASON = 'PRESCRIPTION_REASON'
    PRESCRIPTION_ATTACHMENT = 'PRESCRIPTION_ATTACHMENT'
    ENCOUNTER = 'ENCOUNTER'


@unique
class ResponseType(models.TextChoices):
    TEXT = 'TEXT'
    TEXTAREA = 'TEXTAREA'
    SELECT = 'SELECT'
    RADIO = 'RADIO'
    CHECKBOX = 'CHECKBOX'
    DATETIME = 'DATETIME'
    DATE = 'DATE'
    TIME = 'TIME'
    PASSWORD = 'PASSWORD'
    NUMBER = 'NUMBER'
    EMAIL = 'EMAIL'
    IMAGE = 'IMAGE'
    FILE = 'FILE'
    FILES = 'FILES'

@unique
class Type(models.TextChoices):
    ACTIVATE = '[BKU CINEMA] Kích hoạt tài khoản'
    RESET_PASSWORD = '[BKU CINEMA] Reset mật khẩu'
    CONTACT_REPLY = 'Phản hồi từ BKU CINEMA'
