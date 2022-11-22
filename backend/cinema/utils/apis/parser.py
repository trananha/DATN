from __future__ import annotations

import functools
from typing import Type

from rest_framework.parsers import JSONParser

from utils.schema import Schema

from .schema2swagger import schema2swagger as get_swagger

IN_QUERY = 'IN_QUERY'
IN_FORM = 'IN_FORM'
IN_BODY = 'IN_BODY'
IN_URL = 'IN_URL'


def parser(_in: str, schema: Type[Schema]):
    """Decorator for parsing request body.

    :param _in: IN_BODY or IN_FORM or IN_QUERY - type of data in request
    :param schema: Schema for validation of data
    """

    def decorator(func):

        @functools.wraps(func)
        def wrapper(cls, request, *args, **kwargs):
            if _in == IN_BODY:
                request_data = request.data
            elif _in == IN_FORM:
                request_data = request.POST.dict()
            elif _in == IN_QUERY:
                request_data = request.GET.dict()
            elif _in == IN_URL:
                request_data = kwargs
            else:
                raise ValueError('Unknown _in type')

            valid_data = schema().load(request_data, pop=True)

            if ('data' in kwargs):
                kwargs['data'].update(valid_data)
            else:
                kwargs['data'] = valid_data

            return func(cls, request, *args, **kwargs)

        swagger_parameter = get_swagger(schema=schema, parse_in=_in)

        if (_in == IN_BODY):
            wrapper.parser_in = [JSONParser]
            if hasattr(decorator, 'request_body_schema'):
                raise ValueError('Parser can be applied only once')
            wrapper.request_body_schema = swagger_parameter
        else:
            if hasattr(decorator, 'manual_parameters_schema'):
                decorator.manual_parameters_schema.extend(swagger_parameter)
            else:
                wrapper.manual_parameters_schema = swagger_parameter

        return wrapper
    return decorator
