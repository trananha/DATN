from datetime import datetime

from django.http import JsonResponse
from rest_framework import exceptions


class ResponseHandleWiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if response.status_code == 401:
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": response.status_code,
                "message_code": 'EXPIRED_SESSION',
                "message": 'Session has expired',
                "current_time": datetime.now(),
            })

        if response.status_code == 403:
            message = response.data.get('detail', 'Permission denied')
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": response.status_code,
                "message_code": 'PERMISSION_DENIED',
                "message": message or 'Permission denied',
                "current_time": datetime.now(),
            })

        if response.status_code == 404:
            if 'Not Found' == response.reason_phrase:
                return JsonResponse({
                    "data": None,
                    "errors": [],
                    "error_code": response.status_code,
                    "message_code": 'PAGE_NOT_FOUND',
                    "message": 'Page not found',
                    "current_time": datetime.now(),
                })

        if response.status_code == 405:
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": response.status_code,
                "message_code": 'METHOD_NOT_ALLOWED',
                "message": response.data['detail'],
                "current_time": datetime.now(),
            })

        if response.status_code == 302:
            # Handle 302 status_code
            pass
        elif response.status_code != 200:
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": response.status_code,
                'message_code': 'CONTACT_ADMIN_FOR_SUPPORT',
                "message": 'Contact admin for support',
                "current_time": datetime.now(),
            })

        return response

    def process_exception(self, request, exception):
        if type(exception) is exceptions.NotFound:
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": 404,
                "message_code": 'NOT_FOUND',
                "message": str(exception),
                "current_time": datetime.now(),
            })
        elif type(exception) is exceptions.PermissionDenied:
            return JsonResponse({
                "data": None,
                "errors": [],
                "error_code": 401,
                "message_code": 'PERMISSION_DENIED',
                "message": str(exception),
                "current_time": datetime.now(),
            })
