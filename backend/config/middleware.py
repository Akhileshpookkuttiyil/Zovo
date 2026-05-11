from django.http import HttpResponse

from django.conf import settings


class SimpleCorsMiddleware:
    """Simple CORS middleware for development and local frontend integration."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        origin = request.headers.get('Origin')
        allowed_origins = getattr(settings, 'CORS_ALLOWED_ORIGINS', [])
        is_allowed_origin = bool(origin and origin in allowed_origins)

        if request.method == 'OPTIONS' and is_allowed_origin:
            response = HttpResponse()
            response['Access-Control-Allow-Origin'] = origin
            response['Access-Control-Allow-Methods'] = 'GET, POST, PUT, PATCH, DELETE, OPTIONS'
            response['Access-Control-Allow-Headers'] = 'Content-Type, Authorization, X-CSRFToken'
            response['Access-Control-Allow-Credentials'] = 'true'
            response['Vary'] = 'Origin'
            return response

        response = self.get_response(request)

        if is_allowed_origin:
            response['Access-Control-Allow-Origin'] = origin
            response['Access-Control-Allow-Credentials'] = 'true'
            response['Vary'] = 'Origin'

        return response
