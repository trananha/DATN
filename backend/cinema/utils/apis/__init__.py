import functools
import logging
import time
from datetime import datetime
from typing import List

from django.core.exceptions import FieldError, ValidationError
from django.db import connection, reset_queries
from django.http import JsonResponse
from drf_yasg.utils import swagger_auto_schema
from rest_framework import serializers, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import JSONParser

from utils.exceptions import BaseException, ExceptionQueue, ValidationError

from .parser import IN_BODY, IN_FORM
from .schema2swagger import schema2swagger as get_swagger

LOGGER = logging.getLogger(__name__)


class EmptySerializer(serializers.Serializer):
    pass


class AbstractView(viewsets.GenericViewSet):
    serializer_class = EmptySerializer


class APIHandle(object):
    def __init__(self, methods: List[str], parse_in=IN_FORM, url_path='/', schema=None):
        self.methods = methods
        self.url_path = url_path
        self.schema = schema
        self.parse_in = parse_in

        if (self.schema):
            self.swagger_parameter = get_swagger(
                self.schema,
                parse_in=parse_in
            )
        else:
            self.swagger_parameter = []

        self.action_config = {
            'methods': self.methods,
            'detail': False,
            'url_path': self.url_path
        }

        if self.parse_in == IN_BODY:
            self.swagger_config = {
                'request_body': self.swagger_parameter,
                'response': {200: ""},
            }
            self.action_config['parser_classes'] = [JSONParser]

        else:
            self.swagger_config = {
                'manual_parameters': self.swagger_parameter,
                'response': {200: ""},
            }

    def check_permission(self, class_view, request):
        if hasattr(class_view, 'permissions') and isinstance(class_view.permissions, list):
            api_permission = class_view.permissions

            for permission_class in api_permission:
                permission_class(request).has_permission()

    def parse_request(self, request):
        if (self.schema):
            if (self.parse_in == IN_BODY):
                data = request.data
            elif (self.parse_in == IN_FORM):
                data = request.POST.dict()
            else:
                data = request.GET.dict()

            return self.schema.load(data)
        return {}

    def __call__(self, func):
        if hasattr(func, 'parser_in'):
            self.action_config['parser_classes'] = func.parser_in
        if hasattr(func, 'request_body_schema'):
            self.swagger_config['request_body'] = func.request_body_schema
        if hasattr(func, 'manual_parameters_schema'):
            self.swagger_config['manual_parameters'] = func.manual_parameters_schema

        @swagger_auto_schema(**self.swagger_config)
        @action(**self.action_config)
        @functools.wraps(func)
        def run_func(cls, request, *args, **kwargs):

            reset_queries()
            start_queries, start = len(connection.queries), time.perf_counter()

            errors_queue = ExceptionQueue()

            response_data = None

            try:
                self.check_permission(cls, request)

                request_data = self.parse_request(request)

                if ('data' in kwargs):
                    kwargs['data'].update(request_data)
                else:
                    kwargs['data'] = request_data

                response_data = func(cls, request, *args, **kwargs)

            except BaseException as exception:
                logging.exception(exception)
                errors_queue += exception

            except ExceptionQueue as exception:
                logging.exception(exception)
                errors_queue += exception

            except (ValueError, KeyError, TypeError, FieldError, ValidationError) as exception:
                logging.exception(exception)
                errors_queue += ValidationError(message=str(exception))
            except Exception as exception:
                logging.exception(exception)
                errors_queue += BaseException(
                    message_code='CONTACT_ADMIN_FOR_SUPPORT'
                )

            finally:
                end = time.perf_counter()
                end_queries = len(connection.queries)

                print(f"Function : {func.__name__}")
                print(f"Number of Queries : {end_queries - start_queries}")
                print(f"Finished in : {end - start}")
                print("======================================")

                if (errors_queue):
                    data = errors_queue.to_response()
                else:
                    data = {
                        'data': response_data,
                        'message_code': 'SUCCESS',
                        'message': 'Success',
                        'error_code': 0,
                    }

                return JsonResponse(data={**data, 'current_time': datetime.now()})

        return run_func
