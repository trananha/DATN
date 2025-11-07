from django.db import models
from rest_framework.exceptions import NotFound
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager

from utils.enums import Gender
from utils.enums import Status
from utils.messages import NOT_FOUND_USER


class UserManager(BaseUserManager):
    def create_user(self, email, password=None):
        """
        Creates and saves a User with the given email and password.
        """
        if not email:
            raise ValueError('Users must have an email address')
        user = self.model(
            email=email,
        )
        user.username = email.split('@')[0]
        user.set_password(password)
        user.is_superuser = False
        user.is_admin = False
        user.active = False
        user.save(using=self._db)
        return user
    def create_staffuser(self, email, password):
        """
        Creates and saves a staff user with the given email and password.
        """
        user = self.create_user(
            password=password,
            email=email,
        )
        user.is_admin = True
        user.save(using=self._db)
        return user
    def create_superuser(self, email, password):
        """
        Creates and saves a superuser with the given email and password.
        """
        user = self.create_user(
            password=password,
            email=email,
        )
        user.is_superuser = True
        user.is_admin = True
        user.active = True
        user.save(using=self._db)
        return user


class User(AbstractBaseUser):
    objects = UserManager()

    REQUIRED_FIELD = (
        'email',
    )

    USERNAME_FIELD = 'email'

    username = models.CharField(max_length=255)

    password = models.CharField(
        max_length=255,
        null=True,
        blank=True,
    )

    email = models.CharField(
        max_length=255,
        null=False,
        blank=False,
        unique=True,
    )

    phone = models.CharField(
        max_length=16,
        null=True,
        blank=True,
    )

    full_name = models.CharField(
        max_length=255,
        null=True,
        blank=True,
    )

    nick_name = models.CharField(
        max_length=255,
        null=True,
        blank = True,
    )

    gender = models.CharField(
        max_length=12,
        null=True,
        blank=True,
        choices=Gender.choices,
        default=Gender.OTHER,
    )

    birthday = models.DateField(
        editable=True,
        null=True,
        blank=True,
    )

    address = models.TextField(
        max_length=255,
        null=True,
        blank=True,
    )

    avatar = models.ForeignKey(
        to='attachment.Attachment',
        on_delete=models.SET_NULL,
        to_field='uid',
        related_name='user_fk_avatar',
        db_column='avatar_uid',
        db_constraint=False,
        null=True,
        blank=True,
    )

    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.AVAILABLE,
    )

    active = models.BooleanField(
        default=False,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        null=True,
        blank=True,
    )

    activate_code = models.CharField(
        max_length=6,
        null=True,
        blank=True,
    )

    is_superuser = models.BooleanField(default= False)
    is_admin = models.BooleanField(default= False)

    @property
    def is_staff(self):
        return self.is_admin

    def has_perm(self, perm, obj=None):
        return True

    def has_module_perms(self, perm, obj=None):
        return True
    
    def __str__(self) -> str:
        return self.email

    @staticmethod
    def get_user(email):
        try:        
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise NotFound(NOT_FOUND_USER)
        return user
