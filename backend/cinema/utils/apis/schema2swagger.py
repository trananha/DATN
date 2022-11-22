from typing import Type

from drf_yasg import openapi

from utils.schema import Schema, fields, validate

parse_in_switch = {
    'IN_QUERY': openapi.IN_QUERY,
    'IN_BODY': openapi.IN_BODY,
    'IN_FORM': openapi.IN_FORM,
    'IN_URL': openapi.IN_PATH,
}


def schema2swagger(schema: Type[Schema], parse_in='GET'):
    if isinstance(schema, type):
        schema_fields = schema().load_fields
    else:
        schema_fields = schema.load_fields

    if parse_in == 'IN_BODY':
        return swagger_handle_for_body(schema_fields)
    else:
        return swagger_handle_for_form(schema_fields, parse_in)


def swagger_handle_for_form(schema_fields, parse_in):

    swagger = []
    for field, field_config in schema_fields.items():

        items = None
        for validator in field_config.validators:
            if isinstance(validator, validate.OneOf):
                items = validator.choices
                break
            elif isinstance(validator, validate.OneOfEnum):
                items = list(validator.enum_class.__members__.keys())
                break

        if isinstance(field_config, (fields.Integer, fields.Date, fields.DateTime, fields.Boolean, fields.String)):
            swagger.append(
                openapi.Parameter(
                    name=field,
                    in_=parse_in_switch.get(parse_in, openapi.IN_QUERY),
                    required=(parse_in == 'IN_URL') or field_config.required,
                    default=field_config.load_default if field_config.load_default else None,
                    enum=items,
                    **field_config.SWAGGER_CONFIG,
                )
            )

    return swagger


def swagger_handle_for_body(schema_fields):

    required = []
    parameters = {}

    for field, field_config in schema_fields.items():
        if (field_config.required):
            required.append(field)

        items = None
        for validator in field_config.validators:
            if isinstance(validator, validate.OneOf):
                items = validator.choices
                break
            elif isinstance(validator, validate.OneOfEnum):
                items = list(validator.enum_class.__members__.keys())
                break

        if isinstance(field_config, (fields.Integer, fields.Date, fields.DateTime, fields.Boolean, fields.String)):
            parameters[field] = openapi.Schema(
                default=field_config.load_default if field_config.load_default else None,
                enum=items,
                **field_config.SWAGGER_CONFIG,
            )
        elif isinstance(field_config, fields.List):
            inner = field_config.inner

            if isinstance(inner, (fields.Integer, fields.Date, fields.DateTime, fields.Boolean, fields.String)):
                parameters[field] = openapi.Schema(
                    default=field_config.load_default if field_config.load_default else None,
                    items=openapi.Schema(**inner.SWAGGER_CONFIG),
                    type=openapi.TYPE_ARRAY,
                )
            else:
                parameters[field] = openapi.Schema(
                    default=field_config.load_default if field_config.load_default else None,
                    type=openapi.TYPE_ARRAY,
                    items=swagger_handle_for_body(
                        inner.schema  # type: ignore
                    ),
                )

        elif isinstance(field_config, fields.Nested):
            sub_swagger: openapi.Schema = schema2swagger(
                field_config.schema,  # type: ignore
                parse_in='IN_BODY',
            )  # type: ignore

            if (field_config.many):
                parameters[field] = openapi.Schema(
                    type=openapi.TYPE_ARRAY,
                    items=sub_swagger,
                )
            else:
                parameters[field] = openapi.Schema(
                    type=openapi.TYPE_OBJECT,
                    properties=sub_swagger.properties,
                    required=getattr(sub_swagger, 'required', None),
                )

    return openapi.Schema(
        type=openapi.TYPE_OBJECT,
        properties=parameters,
        required=required if required else None,
    )


__all__ = [
    'schema2swagger',
]
